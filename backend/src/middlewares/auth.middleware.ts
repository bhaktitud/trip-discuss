import { NextFunction, Request, Response } from 'express';
import { verifyJwt } from '../utils/jwt';
import { ApiError } from '../errors/api-error';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role?: string;
  };
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authorization = req.headers.authorization;
  if (!authorization?.startsWith('Bearer ')) {
    return next(new ApiError(401, 'Authorization token missing or malformed'));
  }

  const token = authorization.replace('Bearer ', '');
  try {
    const payload = verifyJwt<{ sub: string; email: string; role?: string }>(token);
    req.user = { id: payload.sub, email: payload.email, role: payload.role };
    return next();
  } catch (error) {
    return next(new ApiError(401, 'Invalid or expired token'));
  }
};

export const adminMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user || req.user.role !== 'admin') {
    return next(new ApiError(403, 'Admin access required'));
  }
  next();
};

