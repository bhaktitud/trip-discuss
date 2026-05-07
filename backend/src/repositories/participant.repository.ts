import { prisma } from '../utils/prisma';
import type { ParticipantStatus, TripParticipant } from '@prisma/client';

export const participantRepository = {
  create: async (data: { tripDepartureId: string; userId: string; status?: ParticipantStatus }) => {
    return prisma.tripParticipant.create({ data });
  },

  findActiveByDepartureAndUser: async (tripDepartureId: string, userId: string): Promise<TripParticipant | null> => {
    return prisma.tripParticipant.findFirst({
      where: { tripDepartureId, userId, status: { not: 'cancelled' } },
    });
  },

  countByDeparture: async (tripDepartureId: string): Promise<number> => {
    return prisma.tripParticipant.count({ where: { tripDepartureId, status: { not: 'cancelled' } } });
  },

  countPaidByDeparture: async (tripDepartureId: string): Promise<number> => {
    return prisma.tripParticipant.count({ where: { tripDepartureId, status: 'dp_paid' } });
  },

  updateStatus: async (id: string, status: ParticipantStatus) => {
    return prisma.tripParticipant.update({ where: { id }, data: { status } });
  },

  findByDepartureId: async (tripDepartureId: string) => {
    return prisma.tripParticipant.findMany({ where: { tripDepartureId } });
  },
};
