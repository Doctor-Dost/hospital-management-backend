

// routes/dashboard.routes.ts

import { Router } from 'express';
import * as dashboardController from '../controllers/dashboard.controller';
import { AuthMiddleware } from '../middleware/authMiddleware';
import { authorizeRoles } from '../middleware/authorizeRoles';
import { UserRole } from '../database/enums/UserRole';

const router = Router();

router.get('/', AuthMiddleware, authorizeRoles(UserRole.ADMIN), dashboardController.getDashboardData);


router.get('/export', AuthMiddleware, authorizeRoles(UserRole.ADMIN), dashboardController.exportDashboardCSV);

export default router;
