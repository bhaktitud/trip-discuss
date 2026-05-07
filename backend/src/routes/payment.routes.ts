import { Router } from 'express';
import { paymentController } from '../controllers/payment.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validateDto } from '../middlewares/validate.middleware';
import { payPaymentSchema } from '../dtos/payment.dto';

const router = Router();

router.post('/:paymentId/pay', authMiddleware, validateDto(payPaymentSchema), paymentController.payDeposit);

export default router;
