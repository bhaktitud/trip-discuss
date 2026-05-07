import jwt from 'jsonwebtoken';
import { config } from '../config';

export type JwtPayload = {
  sub: string;
  email: string;
  role?: string;
};

export const signJwt = (payload: JwtPayload): string => {
  return jwt.sign(payload, config.jwtSecret, { expiresIn: '7d' });
};

export const verifyJwt = <T = JwtPayload>(token: string): T => {
  return jwt.verify(token, config.jwtSecret) as T;
};
