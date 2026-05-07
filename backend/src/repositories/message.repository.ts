import { prisma } from '../utils/prisma';
import type { Message, MessageType } from '@prisma/client';

export const messageRepository = {
  createMessage: async (data: { tripId: string; userId?: string; content: string; type?: MessageType }): Promise<Message> => {
    return prisma.message.create({ data });
  },
  findLastByTripId: async (tripId: string): Promise<Message[]> => {
    return prisma.message.findMany({ where: { tripId }, orderBy: { createdAt: 'asc' } });
  },
};
