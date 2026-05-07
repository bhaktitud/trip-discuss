import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import routes from './routes';
import { apiRateLimiter } from './middlewares/rate-limit.middleware';
import { errorHandler } from './middlewares/error.middleware';
import { loggingMiddleware } from './middlewares/logging.middleware';
import { openApiDocument } from './docs/openapi';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(loggingMiddleware);
app.use(apiRateLimiter);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openApiDocument));
app.use('/api/v1', routes);
app.use(errorHandler);

export default app;
