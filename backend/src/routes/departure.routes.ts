import { Router } from 'express';
import { departureController } from '../controllers/departure.controller';
import { authMiddleware, adminMiddleware } from '../middlewares/auth.middleware';
import { validateDto } from '../middlewares/validate.middleware';
import { updateDepartureSchema, joinDepartureSchema } from '../dtos/departure.dto';

const router = Router();

router.put('/:departureId', authMiddleware, adminMiddleware, validateDto(updateDepartureSchema), departureController.updateDeparture);
router.delete('/:departureId', authMiddleware, adminMiddleware, departureController.deleteDeparture);
router.post('/:departureId/join', authMiddleware, validateDto(joinDepartureSchema), departureController.joinDeparture);

export default router;
