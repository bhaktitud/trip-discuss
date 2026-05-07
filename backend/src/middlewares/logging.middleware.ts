import { NextFunction, Request, Response } from 'express';
import { logger } from '../utils/logger';

export const loggingMiddleware = (req: Request, res: Response, next: NextFunction) => {
  logger.info({ method: req.method, path: req.path, query: req.query, body: req.body }, 'Incoming request');
  next();
};
