

// routes/doctor.routes.ts
import { Router } from 'express';
import { DoctorController } from '../controllers/doctor.controller';

const router = Router();


router.get('/patients', DoctorController.getAssignedPatients);
router.get('/patient/:patientId', DoctorController.getPatientDetails);
router.get('/patient/:patientId/document/:documentId/download', DoctorController.downloadDocument);
router.post('/patient/:patientId/clinical-notes', DoctorController.addClinicalNote);
router.get('/patient/:patientId/clinical-notes', DoctorController.getClinicalNotes);

export default router;
