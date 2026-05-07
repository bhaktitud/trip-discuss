import http from 'http';
import app from './app';
import { config } from './config';
import { initRedis } from './utils/redis';
import { initSocketServer } from './sockets/socket';
import { prisma } from './utils/prisma';
import { logger } from './utils/logger';

const server = http.createServer(app);

const start = async () => {
  try {
    await prisma.$connect();
    await initRedis();
    await initSocketServer(server);

    server.listen(config.port, () => {
      logger.info({ port: config.port }, 'Trip Discuss backend is running');
    });
  } catch (error) {
    logger.error({ error }, 'Failed to start server');
    process.exit(1);
  }
};

start();
