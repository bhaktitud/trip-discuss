import { Request, Response, NextFunction } from 'express';
import { authService } from '../services/auth.service';
import { success } from '../utils/response';

class AuthController {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const payload = await authService.register(req.body);
      return success(res, payload, 201);
    } catch (error) {
      next(error);
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const payload = await authService.login(req.body);
      return success(res, payload);
    } catch (error) {
      next(error);
    }
  }
}

export const authController = new AuthController();
