import { Request, Response, NextFunction } from 'express';
import { tripService } from '../services/trip.service';
import { participationService } from '../services/participation.service';
import { success } from '../utils/response';
import { AuthRequest } from '../middlewares/auth.middleware';

class TripController {
  async listTrips(_req: Request, res: Response, next: NextFunction) {
    try {
      const trips = await tripService.getAllTrips();
      return success(res, trips);
    } catch (error) {
      next(error);
    }
  }

  async getTrip(req: Request, res: Response, next: NextFunction) {
    try {
      const trip = await tripService.getTripById(req.params.tripId);
      return success(res, trip);
    } catch (error) {
      next(error);
    }
  }

  async getMessages(req: Request, res: Response, next: NextFunction) {
    try {
      const messages = await tripService.getMessages(req.params.tripId);
      return success(res, messages);
    } catch (error) {
      next(error);
    }
  }

  async createTrip(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const trip = await tripService.createTrip({ ...req.body, createdBy: req.user!.id });
      return success(res, trip, 201);
    } catch (error) {
      next(error);
    }
  }

  async joinTrip(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const result = await participationService.joinDeparture({ departureId: req.params.tripId, userId: req.user!.id });
      return success(res, result, 201);
    } catch (error) {
      next(error);
    }
  }
}

export const tripController = new TripController();
