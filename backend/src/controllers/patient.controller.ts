import { Request, Response } from 'express';
import { Service } from 'typedi';
import { PatientService } from '../services/patient.service';
import { CreatePatientDto, UpdatePatientStatusDto, AddClinicalNoteDto } from '../shared/dtos/patient.dto';
import { CustomRequest } from '../middleware/authMiddleware'; // adjust path if needed



@Service()
export class PatientController {
  constructor(private readonly patientService: PatientService) {}

  // createPatient = async (req: Request, res: Response) => {
  //   try {
  //     const customReq = req as CustomRequest;

  //     const data = req.body as CreatePatientDto;
  //     const files = req.files as Express.Multer.File[];
  //     const adminUserId = customReq.user?.userId;

  //   if (!adminUserId) {
  //     return res.status(401).json({ error: 'Unauthorized: Admin user not found' });
  //   }
  //     const patient = await this.patientService.createPatient(data, files, adminUserId);
  //     res.status(201).json({ message: 'Patient created successfully', patient });
  //   } catch (err: any) {
  //     res.status(500).json({ error: err.message });
  //   }
  // };

  createPatient = async (req: Request, res: Response) => {
  try {
    const data = req.body as CreatePatientDto;
    const files = req.files as Express.Multer.File[];

    // 👇 Cast to CustomRequest to get `user`
    const customReq = req as CustomRequest;
    const adminUserId = customReq.user?.userId;

    if (!adminUserId) {
      return res.status(401).json({ error: 'Unauthorized: Admin user not found' });
    }

    const patient = await this.patientService.createPatient(data, files, adminUserId);

    res.status(201).json({ message: 'Patient created successfully', patient });
   } catch (err: any) {
     console.error(err);
     res.status(500).json({ error: err.message });
   }
  } ;

  getAllPatients = async (req: Request, res: Response) => {
    try {
      const patients = await this.patientService.getAllPatients();
      res.status(200).json(patients);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  };

  updatePatientStatus = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const data = req.body as UpdatePatientStatusDto;

      const patient = await this.patientService.updatePatientStatus(id, data);
      res.status(200).json({ message: 'Patient status updated', patient });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  };

  getAssignedPatients = async (req: Request, res: Response) => {
    try {
      const doctor = req.body.user;
      const patients = await this.patientService.getAssignedPatients(doctor.user_id);
      res.status(200).json(patients);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  };

  addClinicalNote = async (req: Request, res: Response) => {
    try {
      const { id: patientId } = req.params;
      const data = req.body as AddClinicalNoteDto;
      const doctor = req.body.user;

      const note = await this.patientService.addClinicalNote(patientId, doctor, data);
      res.status(201).json({ message: 'Clinical note added', note });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  };

  listDocuments = async (req: Request, res: Response) => {
    try {
      const { id: patientId } = req.params;
      const docs = await this.patientService.getDocuments(patientId);
      res.status(200).json(docs);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  };

  downloadDocument = async (req: Request, res: Response) => {
    try {
      const { id: patientId, docId } = req.params;
      const filePath = await this.patientService.getDocumentPath(patientId, docId);
      res.download(filePath);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  };
}
