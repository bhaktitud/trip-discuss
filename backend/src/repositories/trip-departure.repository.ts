import { prisma } from '../utils/prisma';
import type { TripDeparture, DepartureStatus } from '@prisma/client';

export const tripDepartureRepository = {
  create: async (data: {
    tripId: string;
    departureDate: Date;
    minParticipants: number;
    maxParticipants: number;
    status?: DepartureStatus;
  }): Promise<TripDeparture> => {
    return prisma.tripDeparture.create({ data });
  },

  findById: async (id: string): Promise<TripDeparture | null> => {
    return prisma.tripDeparture.findUnique({
      where: { id },
      include: {
        participants: true,
        payments: true,
        trip: true,
      },
    });
  },

  findByTripId: async (tripId: string): Promise<TripDeparture[]> => {
    return prisma.tripDeparture.findMany({
      where: { tripId },
      include: {
        participants: { where: { status: 'dp_paid' } },
        _count: { select: { participants: { where: { status: 'dp_paid' } } } },
      },
      orderBy: { departureDate: 'asc' },
    });
  },

  update: async (id: string, data: Partial<{
    departureDate: Date;
    minParticipants: number;
    maxParticipants: number;
    status: DepartureStatus;
  }>): Promise<TripDeparture> => {
    return prisma.tripDeparture.update({ where: { id }, data });
  },

  updateStatus: async (id: string, status: DepartureStatus): Promise<TripDeparture> => {
    return prisma.tripDeparture.update({ where: { id }, data: { status } });
  },

  delete: async (id: string): Promise<void> => {
    await prisma.tripDeparture.delete({ where: { id } });
  },
};
