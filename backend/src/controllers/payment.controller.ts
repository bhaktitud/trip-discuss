import { Response, NextFunction } from 'express';
import { paymentService } from '../services/payment.service';
import { AuthRequest } from '../middlewares/auth.middleware';
import { success } from '../utils/response';

class PaymentController {
  async payDeposit(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const payment = await paymentService.payDeposit({ paymentId: req.params.paymentId, userId: req.user!.id });
      return success(res, payment);
    } catch (error) {
      next(error);
    }
  }
}

export const paymentController = new PaymentController();
