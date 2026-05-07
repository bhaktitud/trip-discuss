import { prisma } from '../utils/prisma';
import type { User } from '@prisma/client';

export const userRepository = {
  findByEmail: async (email: string): Promise<User | null> => {
    return prisma.user.findUnique({ where: { email } });
  },

  findById: async (id: string): Promise<User | null> => {
    return prisma.user.findUnique({ where: { id } });
  },

  countAdmins: async (): Promise<number> => {
    return prisma.user.count({ where: { role: 'admin' } });
  },

  create: async (data: { email: string; password: string; role?: string }): Promise<User> => {
    return prisma.user.create({ data });
  },
};
