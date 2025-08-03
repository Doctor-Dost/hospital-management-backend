import { Router } from 'express';
import { Container } from 'typedi';
import { PatientController } from '../controllers/patient.controller';
import { AuthMiddleware } from '../middleware/authMiddleware';
import { authorizeRoles } from '../middleware/authorizeRoles';
import { UserRole } from '../database/enums/UserRole';
import { patientDocumentUpload } from '../middleware/upload';

const router = Router();
const controller = Container.get(PatientController);

 
 
router.post(
  '/register-patients',
  AuthMiddleware,
  authorizeRoles(UserRole.ADMIN),
  patientDocumentUpload.array('documents'),
  controller.createPatient
);

 
router.get(
  '/get-patients',
  AuthMiddleware,
  authorizeRoles(UserRole.ADMIN),
  controller.getAllPatients
);

 router.patch(
  '/patients/:id/status',
  AuthMiddleware,
  authorizeRoles(UserRole.ADMIN),
  controller.updatePatientStatus
);

 router.get(
  '/patients/:id/documents',
  AuthMiddleware,
  authorizeRoles(UserRole.ADMIN, UserRole.DOCTOR),
  controller.listDocuments
);

 router.get(
  '/patients/:id/documents/:docId/download',
  AuthMiddleware,
  authorizeRoles(UserRole.ADMIN, UserRole.DOCTOR),
  controller.downloadDocument
);


router.get(
  '/doctor/patients',
  AuthMiddleware,
  authorizeRoles(UserRole.DOCTOR),
  controller.getAssignedPatients
);

 router.post(
  '/patients/:id/notes',
  AuthMiddleware,
  authorizeRoles(UserRole.DOCTOR),
  controller.addClinicalNote
);

export default router;
