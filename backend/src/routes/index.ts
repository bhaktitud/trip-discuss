import { Router } from 'express';
import authRoutes from './auth.routes';
import tripRoutes from './trip.routes';
import departureRoutes from './departure.routes';
import paymentRoutes from './payment.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/trips', tripRoutes);
router.use('/departures', departureRoutes);
router.use('/payments', paymentRoutes);
router.get('/health', (_req, res) => res.json({ success: true, data: { status: 'ok' }, error: null }));

export default router;
