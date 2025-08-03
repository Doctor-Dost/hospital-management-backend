

 import { AppDataSource } from '../config/database';
import { Service } from 'typedi';
import { Doctor } from '../database/models/Doctor';
import { Patient } from '../database/models/Patient';
import { ClinicalNotes } from '../database/models/ClinicalNote';
import { PatientDocument } from '../database/models/PatientDocument';
import path from 'path';
import fs from 'fs';

@Service()
export class DoctorService {
  private doctorRepo = AppDataSource.getRepository(Doctor);
  private patientRepo = AppDataSource.getRepository(Patient);
  private noteRepo = AppDataSource.getRepository(ClinicalNotes);
  private docRepo = AppDataSource.getRepository(PatientDocument);


  async getAllDoctors():Promise<Doctor[]>{
    const doctors = await this.doctorRepo.find({
      where: {
        is_deleted : false
      },
      relations: ['user']
    });

    return doctors;
  }


  async getAssignedPatients(userId: string) {
   const doctor = await this.doctorRepo.findOne({
    where: { user_id: userId, is_deleted: false },
  });

   if (!doctor) {
    return [];
  }

   return this.patientRepo.find({
    where: { assigned_doctor_id: doctor.doctor_id, is_deleted: false },
    relations: [
      'assignedDoctor',
      'assignedBed',
      'assignedBed.room',
      'documents',
      'clinicalNotes',
    ],
    order: { created_at: 'DESC' },
  });
}



  async getPatientDetails(patientId: string) {
    const patient = await this.patientRepo.findOne({
      where: { patient_id: patientId },
      relations: ['documents', 'clinicalNotes'],
    });
    if (!patient) throw new Error('Patient not found');
    return patient;
  }




  async getPatientDocument(doctorId: string, patientId: string, documentId: string): Promise<string> {
    const patient = await this.patientRepo.findOne({
      where: { patient_id: patientId },
      relations: ['assignedDoctor', 'documents'],
    });

    if (!patient) throw new Error('Patient not found');
    if (patient.assigned_doctor_id !== doctorId) throw new Error('Unauthorized access');

    const document = await this.docRepo.findOne({
      where: { document_id: documentId, patient_id: patientId },
    });

    if (!document) throw new Error('Document not found');

    const filePath = path.join(__dirname, '..', '..', 'uploads', document.document_path);
    if (!fs.existsSync(filePath)) throw new Error('File not found on server');

    return filePath;
  }




  async addClinicalNote(userId: string, patientId: string, note: string) {
   const doctor = await this.doctorRepo.findOne({ where: { user_id: userId } });
  if (!doctor) throw new Error('Doctor not found');

   const patient = await this.patientRepo.findOneBy({ patient_id: patientId });
  if (!patient) throw new Error('Patient not found');

   const newNote = this.noteRepo.create({
    doctor,
    doctor_id: doctor.doctor_id,
    patient,
    patient_id: patientId,
    note_content: note,
  });
  return await this.noteRepo.save(newNote);
}



  async getClinicalNotes(patientId: string) {
    return await this.noteRepo.find({
      where: { patient_id: patientId, is_deleted: false },
      relations: ['doctor'],
      order: { created_at: 'DESC' },
    });
  }
}
