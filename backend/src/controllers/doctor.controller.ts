// controllers/doctor.controller.ts
import { Request, Response } from 'express';
import { DoctorService } from '../services/doctor.service';
import { Container } from 'typedi';

const doctorService = Container.get(DoctorService);

export class DoctorController {


  static async getAllDoctors(req: Request, res: Response){
  try {
    const doctors = await doctorService.getAllDoctors();
    return res.status(200).json(doctors);
  } catch (error: any) {
    console.error('Error getting doctors:', error.message);
    return res.status(500).json({ message: error.message || 'Something went wrong' });
  }
}
  static async getAssignedPatients(req: Request, res: Response) {
    try {
      // The authenticated doctor ID is injected by the AuthMiddleware
      const user = (req as any).user;
      const doctorId = user?.userId;
      if (!doctorId) {
        return res.status(400).json({ message: 'Invalid doctor ID' });
      }
      const data = await doctorService.getAssignedPatients(doctorId);
      return res.json(data);
    } catch (err: any) {
      console.error('Error getting assigned patients:', err.message);
      return res.status(500).json({ message: err.message || 'Failed to fetch patients' });
    }
  }

  static async getPatientDetails(req: Request, res: Response) {
    const { patientId } = req.params;
    const data = await doctorService.getPatientDetails(patientId);
    res.json(data);
  }

  static async downloadDocument(req: Request, res: Response) {
    const user = (req as any).user;
    const userId = user?.userId;
    const { patientId, documentId } = req.params;
    if (!userId) {
      return res.status(400).json({ message: 'Invalid doctor ID' });
    }
    try {
      const filePath = await doctorService.getPatientDocument(userId, patientId, documentId);
      return res.download(filePath);
    } catch (err: any) {
      return res.status(400).json({ message: err.message });
    }
  }

  static async addClinicalNote(req: Request, res: Response) {
    try {
      const user = (req as any).user; // set by AuthMiddleware
      const userId = user?.userId;
      const { patientId } = req.params;
      const { note } = req.body;
      if (!userId) {
        return res.status(400).json({ message: 'Invalid doctor ID' });
      }

      const newNote = await doctorService.addClinicalNote(userId, patientId, note);
      return res.json(newNote);
    } catch (err: any) {
      return res.status(400).json({ message: err.message });
    }
  }

  static async getClinicalNotes(req: Request, res: Response) {
    const { patientId } = req.params;
    const notes = await doctorService.getClinicalNotes(patientId);
    res.json(notes);
  }
}
