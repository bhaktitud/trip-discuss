'use client';

import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { io, Socket } from 'socket.io-client';
import type { TripMessage } from '../../features/trip/trip.api';
import { useAuthStore } from '../../features/auth/auth.store';

type TripChatProps = {
  tripId: string;
  messages: TripMessage[];
  setMessages: Dispatch<SetStateAction<TripMessage[]>>;
};

export function TripChat({ tripId, messages, setMessages }: TripChatProps) {
  const [content, setContent] = useState('');
  const [sendError, setSendError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const token = useAuthStore((state) => state.token);
  const userId = useAuthStore((state) => state.user?.id);
  const socketRef = useRef<Socket | null>(null);
  const typingTimeoutRef = useRef<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!token) {
      setIsConnected(false);
      return;
    }

    const socket = io('http://localhost:4000', {
      auth: { token },
      transports: ['websocket'],
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      setIsConnected(true);
      socket.emit('join_room', { tripId });
    });

    socket.on('receive_message', (message: TripMessage) => {
      setMessages((prev) => [...prev, message]);
    });

    socket.on('system_message', (message: Omit<TripMessage, 'id' | 'createdAt'>) => {
      const fullMessage: TripMessage = {
        ...message,
        id: `sys-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, fullMessage]);
    });

    socket.on('typing_update', ({ users }: { users: string[] }) => {
      setTypingUsers(users);
    });

    socket.on('connect_error', (err: { message: string }) => {
      setSendError(`Connection error: ${err.message}`);
      setIsConnected(false);
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
      setTypingUsers([]);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [token, tripId, setMessages]);

  useEffect(() => {
    if (!messagesEndRef.current) {
      return;
    }

    messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        window.clearTimeout(typingTimeoutRef.current);
        typingTimeoutRef.current = null;
      }
      if (socketRef.current?.connected) {
        socketRef.current.emit('stop_typing', { tripId });
      }
    };
  }, [tripId]);

  const sendTyping = () => {
    if (!socketRef.current?.connected) {
      return;
    }

    socketRef.current.emit('typing', { tripId });

    if (typingTimeoutRef.current) {
      window.clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = window.setTimeout(() => {
      if (socketRef.current?.connected) {
        socketRef.current.emit('stop_typing', { tripId });
      }
      typingTimeoutRef.current = null;
    }, 800);
  };

  const handleContentChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(event.target.value);
    if (event.target.value.trim()) {
      sendTyping();
    }
  };

  const stopTyping = () => {
    if (typingTimeoutRef.current) {
      window.clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = null;
    }
    if (socketRef.current?.connected) {
      socketRef.current.emit('stop_typing', { tripId });
    }
  };

  const handleSend = async () => {
    setSendError(null);

    if (!content.trim()) {
      return;
    }

    if (!socketRef.current?.connected) {
      setSendError('Not connected to chat. Please refresh the page.');
      return;
    }

    setIsSending(true);

    try {
      socketRef.current.emit('send_message', { tripId, content });
      setContent('');
      stopTyping();
    } catch (err) {
      setSendError(err instanceof Error ? err.message : 'Failed to send message');
    } finally {
      setIsSending(false);
    }
  };

  const typingLabel = typingUsers.length === 1
    ? `${typingUsers[0]} is typing...`
    : typingUsers.length === 2
      ? `${typingUsers[0]} and ${typingUsers[1]} are typing...`
      : typingUsers.length > 2
        ? `${typingUsers.length} people are typing...`
        : '';

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-slate-900">Trip Chat</h3>
        <div className={`text-xs font-medium ${isConnected ? 'text-green-600' : 'text-rose-600'}`}>
          {isConnected ? '● Connected' : '● Connecting...'}
        </div>
      </div>
      <div className="mt-4 space-y-4 max-h-[420px] overflow-y-auto">
        {messages.map((message) => (
          <div key={message.id} className={`rounded-2xl p-4 ${message.type === 'system' ? 'bg-slate-100 text-slate-700' : 'bg-slate-50 text-slate-900'}`}>
            <div className="text-sm font-medium text-slate-700">
              {message.type === 'system' ? 'System' : message.userId === userId ? 'You' : 'Participant'}
            </div>
            <p className="mt-1 text-sm leading-6">{message.content}</p>
            <div className="mt-2 text-xs text-slate-500">{new Date(message.createdAt).toLocaleString()}</div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="mt-6 space-y-3">
        {typingLabel ? <p className="text-sm text-slate-600">{typingLabel}</p> : null}
        <textarea
          value={content}
          onChange={handleContentChange}
          className="w-full rounded-2xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 outline-none focus:border-sky-500"
          rows={4}
          placeholder="Write a message to your trip group"
          disabled={!token || !isConnected}
        />
        {sendError ? <p className="text-sm text-rose-600">{sendError}</p> : null}
        <button
          onClick={handleSend}
          disabled={!token || !isConnected || isSending}
          className="rounded-full bg-sky-600 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSending ? 'Sending...' : 'Send message'}
        </button>
        {!token ? (
          <p className="text-sm text-slate-600">Login to join the chat and participate in the trip conversation.</p>
        ) : null}
      </div>
    </section>
  );
}
