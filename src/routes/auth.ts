import { Router } from 'express';
import * as authController from '../controllers/auth.controller';
import { loginValidator, signupValidator } from '../validators/auth.validator';

const router = Router();

router.post('/signup', signupValidator, authController.signup);

router.post('/login', loginValidator, authController.login);

router.post('/refresh-token', authController.refreshToken);

export default router;
