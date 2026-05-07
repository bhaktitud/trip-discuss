import { prisma } from '../utils/prisma';
import type { PaymentStatus, Payment } from '@prisma/client';

export const paymentRepository = {
  create: async (data: { tripDepartureId: string; userId: string; amount: number; expiredAt: Date }): Promise<Payment> => {
    return prisma.payment.create({ data });
  },

  findById: async (id: string): Promise<Payment | null> => {
    return prisma.payment.findUnique({ where: { id } });
  },

  updateStatus: async (id: string, status: PaymentStatus) => {
    return prisma.payment.update({ where: { id }, data: { status } });
  },
};
