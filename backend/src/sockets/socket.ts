import { Server as HttpServer } from 'http';
import { Server } from 'socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import { createClient } from 'redis';
import { config } from '../config';
import { verifyJwt } from '../utils/jwt';
import { chatService } from '../services/chat.service';
import { subscribeTripEvents } from '../utils/redis';
import { logger } from '../utils/logger';

export let io: Server;

interface TripEventPayload {
  type: string;
  tripId: string;
  payload: unknown;
}

export const initSocketServer = async (server: HttpServer) => {
  io = new Server(server, {
    cors: { origin: '*' },
  });

  const pubClient = createClient({ url: config.redisUrl });
  const subClient = pubClient.duplicate();
  await Promise.all([pubClient.connect(), subClient.connect()]);
  io.adapter(createAdapter(pubClient, subClient));

  const typingUsersByTrip = new Map<string, Set<string>>();

  const emitTypingUpdate = (tripId: string) => {
    const users = Array.from(typingUsersByTrip.get(tripId) ?? []);
    io.to(tripId).emit('typing_update', { users });
  };

  const removeTypingUserFromTrip = (tripId: string, email: string) => {
    const users = typingUsersByTrip.get(tripId);
    if (!users) {
      return;
    }

    if (users.delete(email)) {
      if (users.size === 0) {
        typingUsersByTrip.delete(tripId);
      }
      emitTypingUpdate(tripId);
    }
  };

  await subscribeTripEvents(async (rawMessage: string) => {
    try {
      const event = JSON.parse(rawMessage) as TripEventPayload;
      io.to(event.tripId).emit(event.type, event.payload);
    } catch (error) {
      logger.error({ error, rawMessage }, 'Failed to parse trip event');
    }
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth.token || socket.handshake.headers.authorization?.toString().replace('Bearer ', '');
    if (!token) {
      return next(new Error('Authentication token required'));
    }

    try {
      const payload = verifyJwt<{ sub: string; email: string; role?: string }>(token);
      socket.data.user = { id: payload.sub, email: payload.email, role: payload.role };
      return next();
    } catch (error) {
      return next(new Error('Invalid authentication token'));
    }
  });

  io.on('connection', (socket) => {
    logger.info({ user: socket.data.user?.email }, 'Socket connected');

    socket.on('join_room', async ({ tripId }: { tripId: string }) => {
      socket.join(tripId);
      const systemMessage = { content: `${socket.data.user.email} joined the trip room`, type: 'system' };
      io.to(tripId).emit('system_message', systemMessage);
    });

    socket.on('typing', ({ tripId }: { tripId: string }) => {
      const email = socket.data.user.email;
      if (!tripId || !email) {
        return;
      }

      const users = typingUsersByTrip.get(tripId) ?? new Set<string>();
      users.add(email);
      typingUsersByTrip.set(tripId, users);
      socket.to(tripId).emit('typing_update', { users: Array.from(users) });
    });

    socket.on('stop_typing', ({ tripId }: { tripId: string }) => {
      const email = socket.data.user.email;
      if (!tripId || !email) {
        return;
      }
      removeTypingUserFromTrip(tripId, email);
    });

    socket.on('send_message', async ({ tripId, content }: { tripId: string; content: string }) => {
      const message = await chatService.sendMessage({ tripId, userId: socket.data.user.id, content });
      io.to(tripId).emit('receive_message', message);
    });

    socket.on('disconnect', () => {
      const email = socket.data.user?.email;
      if (email) {
        for (const tripId of typingUsersByTrip.keys()) {
          removeTypingUserFromTrip(tripId, email);
        }
      }
      logger.info({ user: socket.data.user?.email }, 'Socket disconnected');
    });
  });
};
