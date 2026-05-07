import { Router } from 'express';
import { authController } from '../controllers/auth.controller';
import { validateDto } from '../middlewares/validate.middleware';
import { loginSchema, registerSchema } from '../dtos/auth.dto';

const router = Router();

router.post('/register', validateDto(registerSchema), authController.register);
router.post('/login', validateDto(loginSchema), authController.login);

export default router;
