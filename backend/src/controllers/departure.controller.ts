import { Request, Response, NextFunction } from 'express';
import { tripDepartureRepository } from '../repositories/trip-departure.repository';
import { participationService } from '../services/participation.service';
import { success } from '../utils/response';
import { ApiError } from '../errors/api-error';
import { AuthRequest } from '../middlewares/auth.middleware';

const validDepartureStatuses = ['open', 'confirmed', 'full', 'cancelled'] as const;

type DepartureStatusType = (typeof validDepartureStatuses)[number];

class DepartureController {
  async listDepartures(req: Request, res: Response, next: NextFunction) {
    try {
      const departures = await tripDepartureRepository.findByTripId(req.params.tripId);
      return success(res, departures);
    } catch (error) {
      next(error);
    }
  }

  async createDeparture(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (req.body.status && !validDepartureStatuses.includes(req.body.status as DepartureStatusType)) {
        throw new ApiError(400, 'Invalid departure status');
      }

      const departure = await tripDepartureRepository.create({
        ...req.body,
        tripId: req.params.tripId,
      });
      return success(res, departure, 201);
    } catch (error) {
      next(error);
    }
  }

  async updateDeparture(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      if (req.body.status && !validDepartureStatuses.includes(req.body.status as DepartureStatusType)) {
        throw new ApiError(400, 'Invalid departure status');
      }

      const departure = await tripDepartureRepository.update(req.params.departureId, req.body);
      return success(res, departure);
    } catch (error) {
      next(error);
    }
  }

  async deleteDeparture(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      await tripDepartureRepository.delete(req.params.departureId);
      return success(res, { message: 'Departure deleted' });
    } catch (error) {
      next(error);
    }
  }

  async joinDeparture(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const result = await participationService.joinDeparture({ departureId: req.params.departureId, userId: req.user!.id });
      return success(res, result, 201);
    } catch (error) {
      next(error);
    }
  }
}

export const departureController = new DepartureController();
