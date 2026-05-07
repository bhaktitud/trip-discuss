import { Router } from 'express';
import { tripController } from '../controllers/trip.controller';
import { departureController } from '../controllers/departure.controller';
import { authMiddleware, adminMiddleware } from '../middlewares/auth.middleware';
import { validateDto } from '../middlewares/validate.middleware';
import { createTripSchema } from '../dtos/trip.dto';
import { createDepartureSchema } from '../dtos/departure.dto';

const router = Router();

router.get('/', tripController.listTrips);
router.get('/:tripId', tripController.getTrip);
router.get('/:tripId/messages', tripController.getMessages);
router.post('/', authMiddleware, validateDto(createTripSchema), tripController.createTrip);
router.post('/:tripId/join', authMiddleware, tripController.joinTrip);

router.get('/:tripId/departures', departureController.listDepartures);
router.post('/:tripId/departures', authMiddleware, adminMiddleware, validateDto(createDepartureSchema), departureController.createDeparture);

export default router;
