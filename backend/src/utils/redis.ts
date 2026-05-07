import { createClient, RedisClientType } from 'redis';
import { config } from '../config';
import { logger } from './logger';

export const redisClient: RedisClientType = createClient({ url: config.redisUrl });
export const redisPubClient: RedisClientType = createClient({ url: config.redisUrl });
export const redisSubClient: RedisClientType = createClient({ url: config.redisUrl });

redisClient.on('error', (error) => logger.error({ error }, 'Redis client error'));
redisPubClient.on('error', (error) => logger.error({ error }, 'Redis pub client error'));
redisSubClient.on('error', (error) => logger.error({ error }, 'Redis sub client error'));

export const initRedis = async (): Promise<void> => {
  await Promise.all([redisClient.connect(), redisPubClient.connect(), redisSubClient.connect()]);
};

export const cacheGet = async <T>(key: string): Promise<T | null> => {
  const raw = await redisClient.get(key);
  return raw ? (JSON.parse(raw) as T) : null;
};

export const cacheSet = async (key: string, value: unknown, ttlSeconds = 20): Promise<void> => {
  await redisClient.set(key, JSON.stringify(value), { EX: ttlSeconds });
};

export const publishTripEvent = async (payload: unknown): Promise<number> => {
  return redisPubClient.publish('trip-events', JSON.stringify(payload));
};

export const subscribeTripEvents = async (listener: (payload: string) => void): Promise<void> => {
  await redisSubClient.subscribe('trip-events', listener);
};
