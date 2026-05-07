import { Response } from 'express';

export const success = (res: Response, data: unknown, status = 200) => {
  return res.status(status).json({ success: true, data, error: null });
};

export const failure = (res: Response, error: string, status = 400) => {
  return res.status(status).json({ success: false, data: null, error });
};
