

// routes/doctor.routes.ts
import { Router } from 'express';
import { DoctorController } from '../controllers/doctor.controller';
import { AuthMiddleware } from '../middleware/authMiddleware';
import { authorizeRoles } from '../middleware/authorizeRoles';
import { UserRole } from '../database/enums/UserRole';


const router = Router();

router.get('/doctors', DoctorController.getAllDoctors);


router.get('/patients', DoctorController.getAssignedPatients);
router.get('/patient/:patientId', DoctorController.getPatientDetails);
router.get('/patient/:patientId/document/:documentId/download', DoctorController.downloadDocument);
router.post('/patient/:patientId/clinical-notes', DoctorController.addClinicalNote);
router.get('/patient/:patientId/clinical-notes', DoctorController.getClinicalNotes);

export default router;
