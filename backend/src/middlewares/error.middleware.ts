import { NextFunction, Request, Response } from 'express';
import { ApiError } from '../errors/api-error';
import { logger } from '../utils/logger';

export const errorHandler = (err: Error | ApiError, req: Request, res: Response, next: NextFunction) => {
  logger.error({ err, path: req.path, method: req.method }, 'Unhandled error');

  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({ success: false, data: null, error: err.message });
  }

  return res.status(500).json({ success: false, data: null, error: 'Internal server error' });
};
