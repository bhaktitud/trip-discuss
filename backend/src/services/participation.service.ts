import { ApiError } from '../errors/api-error';
import { prisma } from '../utils/prisma';
import { tripDepartureRepository } from '../repositories/trip-departure.repository';
import { participantRepository } from '../repositories/participant.repository';
import { publishTripEvent } from '../utils/redis';
import { config } from '../config';

class ParticipationService {
  async joinDeparture(input: { departureId: string; userId: string }) {
    const departure = await tripDepartureRepository.findById(input.departureId);
    if (!departure || departure.status === 'cancelled') {
      throw new ApiError(404, 'Departure not available');
    }

    const existing = await participantRepository.findActiveByDepartureAndUser(input.departureId, input.userId);
    if (existing) {
      throw new ApiError(409, 'User already joined this departure');
    }

    const participantCount = await participantRepository.countByDeparture(input.departureId);
    if (participantCount >= departure.maxParticipants) {
      await tripDepartureRepository.updateStatus(departure.id, 'full');
      throw new ApiError(409, 'Departure is already full');
    }

    const expiredAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const result = await prisma.$transaction(async (tx) => {
      const createdParticipant = await tx.tripParticipant.create({
        data: { tripDepartureId: input.departureId, userId: input.userId, status: 'joined' },
      });
      const payment = await tx.payment.create({
        data: {
          tripDepartureId: input.departureId,
          userId: input.userId,
          amount: config.depositAmount,
          expiredAt,
        },
      });
      await tx.message.create({
        data: {
          tripId: departure.tripId,
          content: `A new participant joined departure ${departure.departureDate.toISOString().split('T')[0]}`,
          type: 'system',
        },
      });
      return { participant: createdParticipant, payment };
    });

    if (participantCount + 1 >= departure.maxParticipants) {
      await tripDepartureRepository.updateStatus(departure.id, 'full');
    }

    await publishTripEvent({
      type: 'participant_joined',
      tripId: departure.tripId,
      payload: { userId: input.userId, participantId: result.participant.id, status: result.participant.status },
    });

    await publishTripEvent({
      type: 'departure_updated',
      tripId: departure.tripId,
      payload: {
        departureId: departure.id,
        currentParticipants: participantCount + 1,
        remainingSlots: departure.maxParticipants - (participantCount + 1),
        status: participantCount + 1 >= departure.maxParticipants ? 'full' : departure.status,
      },
    });

    return result;
  }
}

export const participationService = new ParticipationService();
