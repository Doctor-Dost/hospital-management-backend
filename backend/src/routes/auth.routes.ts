


import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { AuthMiddleware } from '../middleware/authMiddleware';
import { authorizeRoles } from '../middleware/authorizeRoles';
import { UserRole } from '../database/enums/UserRole';
import { AuthService } from '../services/auth.service';
import { Container } from 'typedi'

const router = Router();
const authService = Container.get(AuthService)
const controller = new AuthController(authService);

router.post('/login', controller.login.bind(controller));

router.post(
  '/register-doctor',
  AuthMiddleware,
  authorizeRoles(UserRole.ADMIN),
  controller.registerDoctor
);

router.post(
  '/reset-password',
  AuthMiddleware,
  authorizeRoles(UserRole.DOCTOR),
  controller.resetPassword
);

router.post('/refresh-token', controller.refreshToken);


export default router;
