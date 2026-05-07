import { ApiError } from '../errors/api-error';
import { prisma } from '../utils/prisma';
import { paymentRepository } from '../repositories/payment.repository';
import { tripDepartureRepository } from '../repositories/trip-departure.repository';
import { publishTripEvent } from '../utils/redis';

class PaymentService {
  async payDeposit(input: { paymentId: string; userId: string }) {
    const payment = await paymentRepository.findById(input.paymentId);
    if (!payment) {
      throw new ApiError(404, 'Payment not found');
    }
    if (payment.userId !== input.userId) {
      throw new ApiError(403, "Cannot pay another user's deposit");
    }
    if (payment.status !== 'pending') {
      throw new ApiError(400, 'Payment is not pending');
    }
    if (new Date(payment.expiredAt) < new Date()) {
      throw new ApiError(400, 'Payment expired');
    }

    const updated = await prisma.$transaction(async (tx) => {
      const paid = await tx.payment.update({
        where: { id: input.paymentId },
        data: { status: 'paid' },
      });
      await tx.tripParticipant.updateMany({
        where: { tripDepartureId: payment.tripDepartureId, userId: input.userId },
        data: { status: 'dp_paid' },
      });
      const paidCount = await tx.tripParticipant.count({
        where: { tripDepartureId: payment.tripDepartureId, status: 'dp_paid' },
      });
      const departure = await tx.tripDeparture.findUnique({ where: { id: payment.tripDepartureId } });
      if (!departure) {
        throw new ApiError(404, 'Departure not found');
      }
      let departureStatus = departure.status;
      if (paidCount >= departure.minParticipants && departure.status !== 'confirmed') {
        const updatedDeparture = await tx.tripDeparture.update({ where: { id: departure.id }, data: { status: 'confirmed' } });
        departureStatus = updatedDeparture.status;
        await tx.message.create({
          data: {
            tripId: departure.tripId,
            content: `Departure ${departure.departureDate.toISOString().split('T')[0]} is now confirmed`,
            type: 'system',
          },
        });
      }
      await tx.message.create({
        data: {
          tripId: departure.tripId,
          content: `A participant paid deposit for departure ${departure.departureDate.toISOString().split('T')[0]}`,
          type: 'system',
        },
      });
      return { paid, departureStatus, paidCount, tripId: departure.tripId, departureId: departure.id };
    });

    await publishTripEvent({
      type: 'payment_success',
      tripId: updated.tripId,
      payload: { paymentId: updated.paid.id, userId: input.userId, departureStatus: updated.departureStatus, paidCount: updated.paidCount },
    });
    if (updated.departureStatus === 'confirmed') {
      await publishTripEvent({
        type: 'trip_updated',
        tripId: updated.tripId,
        payload: { status: updated.departureStatus },
      });
    }
    await publishTripEvent({
      type: 'departure_updated',
      tripId: updated.tripId,
      payload: {
        departureId: updated.departureId,
        currentParticipants: updated.paidCount,
        remainingSlots: 0, // will be calculated on client or fetch
        status: updated.departureStatus,
      },
    });

    return updated.paid;
  }
}

export const paymentService = new PaymentService();
