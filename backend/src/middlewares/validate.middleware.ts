import { AnyZodObject } from 'zod';
import { NextFunction, Request, Response } from 'express';
import { ApiError } from '../errors/api-error';

export const validateDto = (schema: AnyZodObject) => (req: Request, res: Response, next: NextFunction) => {
  const parsed = schema.safeParse({ body: req.body, params: req.params, query: req.query });
  if (!parsed.success) {
    const message = parsed.error.errors.map((error) => `${error.path.join('.')} ${error.message}`).join(', ');
    return next(new ApiError(400, message));
  }
  return next();
};
