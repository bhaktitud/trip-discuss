import { ApiError } from '../errors/api-error';
import { tripRepository } from '../repositories/trip.repository';
import { messageRepository } from '../repositories/message.repository';
import { TripStatus } from '@prisma/client';

class TripService {
  async getAllTrips() {
    return tripRepository.findAll();
  }

  async getTripById(tripId: string) {
    const trip = await tripRepository.findById(tripId);
    if (!trip) {
      throw new ApiError(404, 'Trip not found');
    }
    return trip;
  }

  async getMessages(tripId: string) {
    return messageRepository.findLastByTripId(tripId);
  }

  async createTrip(input: {
    title: string;
    description: string;
    minParticipants: number;
    maxParticipants: number;
    status?: TripStatus;
    createdBy: string;
  }) {
    if (input.maxParticipants < input.minParticipants) {
      throw new ApiError(400, 'maxParticipants must be greater than or equal to minParticipants');
    }

    const trip = await tripRepository.create({
      title: input.title,
      description: input.description,
      minParticipants: input.minParticipants,
      maxParticipants: input.maxParticipants,
      status: input.status ?? 'open',
      createdByUser: { connect: { id: input.createdBy } },
    });

    return trip;
  }
}

export const tripService = new TripService();
