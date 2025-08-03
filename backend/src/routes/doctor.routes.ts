import { Router } from 'express';
import { DoctorController } from '../controllers/doctor.controller';
import { AuthMiddleware } from '../middleware/authMiddleware';
import { authorizeRoles } from '../middleware/authorizeRoles';
import { UserRole } from '../database/enums/UserRole';

const router = Router();

router.get(
  '/doctors',
  AuthMiddleware,
  authorizeRoles(UserRole.ADMIN),
  DoctorController.getAllDoctors
);

router.get(
  '/patients',
  AuthMiddleware,
  authorizeRoles(UserRole.DOCTOR),
  DoctorController.getAssignedPatients
);
router.get(
  '/patient/:patientId',
  AuthMiddleware,
  authorizeRoles(UserRole.DOCTOR),
  DoctorController.getPatientDetails
);
router.get(
  '/patient/:patientId/document/:documentId/download',
  AuthMiddleware,
  authorizeRoles(UserRole.DOCTOR),
  DoctorController.downloadDocument
);
router.post(
  '/patient/:patientId/clinical-notes',
  AuthMiddleware,
  authorizeRoles(UserRole.DOCTOR),
  DoctorController.addClinicalNote
);
router.get(
  '/patient/:patientId/clinical-notes',
  AuthMiddleware,
  authorizeRoles(UserRole.DOCTOR),
  DoctorController.getClinicalNotes
);

export default router;
