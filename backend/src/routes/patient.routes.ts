import { Router } from 'express';
import { Container } from 'typedi';
import { PatientController } from '../controllers/patient.controller';
import { AuthMiddleware } from '../middleware/authMiddleware';
import { authorizeRoles } from '../middleware/authorizeRoles';
import { UserRole } from '../database/enums/UserRole';
import { patientDocumentUpload } from '../middleware/upload';

const router = Router();
const controller = Container.get(PatientController);

// -------------------- Admin Routes --------------------

// Add patient with documents
router.post(
  '/patients',
//   AuthMiddleware,
//   authorizeRoles(UserRole.ADMIN),
  patientDocumentUpload.array('documents'),
  controller.createPatient
);

// Get all patients
router.get(
  '/patients',
//   AuthMiddleware,
//   authorizeRoles(UserRole.ADMIN),
  controller.getAllPatients
);

// Change patient status (admitted/discharged)
router.patch(
  '/patients/:id/status',
//   AuthMiddleware,
//   authorizeRoles(UserRole.ADMIN),
  controller.updatePatientStatus
);

// List patient documents
router.get(
  '/patients/:id/documents',
//   AuthMiddleware,
//   authorizeRoles(UserRole.ADMIN, UserRole.DOCTOR),
  controller.listDocuments
);

// Download specific document
router.get(
  '/patients/:id/documents/:docId/download',
//   AuthMiddleware,
//   authorizeRoles(UserRole.ADMIN, UserRole.DOCTOR),
  controller.downloadDocument
);

// -------------------- Doctor Routes --------------------

// Get assigned patients for doctor
router.get(
  '/doctor/patients',
//   AuthMiddleware,
//   authorizeRoles(UserRole.DOCTOR),
  controller.getAssignedPatients
);

// Add clinical note to patient
router.post(
  '/patients/:id/notes',
//   AuthMiddleware,
//   authorizeRoles(UserRole.DOCTOR),
  controller.addClinicalNote
);

export default router;
