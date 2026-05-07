import { Prisma, prisma } from '../utils/prisma';
import { cacheGet, cacheSet } from '../utils/redis';
import type { Trip, TripStatus } from '@prisma/client';

export const tripRepository = {
  create: async (data: Prisma.TripCreateInput): Promise<Trip> => {
    return prisma.trip.create({ data });
  },

  findById: async (id: string): Promise<Trip | null> => {
    return prisma.trip.findUnique({
      where: { id },
      include: {
        departures: {
          include: {
            participants: { where: { status: 'dp_paid' } },
            _count: { select: { participants: { where: { status: 'dp_paid' } } } },
          },
        },
      },
    });
  },

  findAll: async (): Promise<Trip[]> => {
    const cacheKey = 'trips:all';
    const cached = await cacheGet<Trip[]>(cacheKey);
    if (cached) {
      return cached;
    }

    const trips = await prisma.trip.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        departures: {
          include: {
            participants: { where: { status: 'dp_paid' } },
            _count: { select: { participants: { where: { status: 'dp_paid' } } } },
          },
        },
      },
    });
    await cacheSet(cacheKey, trips, 30);
    return trips;
  },

  updateStatus: async (id: string, status: TripStatus) => {
    return prisma.trip.update({ where: { id }, data: { status } });
  },
};
