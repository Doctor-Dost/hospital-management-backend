import { Service } from 'typedi';
import { AppDataSource } from '../config/database';
import { Patient } from '../database/models/Patient';
import { User } from '../database/models/User';
import { Bed } from '../database/models/Bed';
import { PatientDocument } from '../database/models/PatientDocument';
import { ClinicalNotes } from '../database/models/ClinicalNote';
import { CreatePatientDto, UpdatePatientStatusDto, AddClinicalNoteDto } from '../shared/dtos/patient.dto';
import { BedStatus } from '../database/enums/BedStatus';
import { PatientStatus } from '../database/enums/PatientDischargeStatus';
import { UserRole } from '../database/enums/UserRole';
import { Doctor } from '../database/models/Doctor';


@Service()
export class PatientService {
  private patientRepository = AppDataSource.getRepository(Patient);
  private bedRepository = AppDataSource.getRepository(Bed);
  private userRepository = AppDataSource.getRepository(User);
  private docRepository = AppDataSource.getRepository(PatientDocument);
  private noteRepository = AppDataSource.getRepository(ClinicalNotes);
  private doctorRepository = AppDataSource.getRepository(Doctor)


async createPatient(
  data: CreatePatientDto,
  files: Express.Multer.File[],
  adminUserId: string 
) {
  const doctor = await this.doctorRepository.findOne({ where: { doctor_id: data.assignedDoctorId } });
  if (!doctor) throw new Error('Assigned doctor not found');

  const adminUser = await this.userRepository.findOne({
    where: { user_id: adminUserId, role: UserRole.ADMIN },
  });

  const bed = await this.bedRepository.findOne({
    where: { bed_id: data.assignedBedId },
    relations: ['room'],
  });

  if (!bed) throw new Error('Invalid bed ID');
  if (bed.status === BedStatus.OCCUPIED) throw new Error('Bed already occupied');

  const patient = this.patientRepository.create({
    name: data.name,
    age: data.age,
    gender: data.gender,
    contact: data.contact,
    address: data.address,
    reason_for_admittance: data.reasonForAdmittance,
    assignedDoctor: doctor,
    assignedBed: bed,
    status: PatientStatus.ADMITTED,
    admitted_at: new Date(data.admissionDate),
    created_at: new Date(),
    is_deleted: false,
  });

  await this.patientRepository.save(patient);

  bed.status = BedStatus.OCCUPIED;
  await this.bedRepository.save(bed);


 if (files && files.length > 0) {
  const existingDocs = await this.docRepository.find({
    where: { patient: patient },
  });

  const existingFileNames = new Set(
    existingDocs.map((doc)=> doc.document_name)
  );

  for (const file of files) {
    if (!existingFileNames.has(file.filename)) {
      const document = new PatientDocument();
      document.document_name = file.filename;
      document.document_path = file.path;
      document.patient = patient;
      document.uploaded_by_user_id = adminUserId;
      await this.docRepository.save(document);
    }
  }

  }

  return patient;
}

async getAllPatients(): Promise<Patient[]> {
  const patients = await this.patientRepository.find({
    relations: [
      'assignedDoctor',
      'assignedBed',
      'documents',
      'clinicalNotes'
    ],
    where: {
      is_deleted: false
    },
    order: {
      created_at: 'DESC'
    }
  });

  return patients;
}



async getAssignedPatients(userId: string) {
   const doctor = await this.doctorRepository.findOne({ where: { user_id: userId } });

   if (!doctor) {
    return [];
  }

  return this.patientRepository.find({
    where: {
      assigned_doctor_id: doctor.doctor_id,  
      status: PatientStatus.ADMITTED,
      is_deleted: false,
    },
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


async updatePatientStatus(patientId: string, data: UpdatePatientStatusDto) {
  const patient = await this.patientRepository.findOne({
    where: { patient_id: patientId },
    relations: ['assignedDoctor', 'assignedBed'],
  });

  if (!patient) throw new Error('Patient not found');

  patient.status = data.status;

  if (data.status === PatientStatus.DISCHARGED) {
    patient.discharged_at = new Date(data.dischargeDate || new Date());

    if (patient.assignedBed) {
      patient.assignedBed.status = BedStatus.AVAILABLE;
      await this.bedRepository.save(patient.assignedBed);
    }

     patient.assigned_doctor_id = null;
    patient.assigned_bed_id = null;
  }

  await this.patientRepository.save(patient);
  return patient;
}


async addClinicalNote(patientId: string, doctor: User, data: AddClinicalNoteDto) {
  const patient = await this.patientRepository.findOne({
    where: { patient_id: patientId },
  });

  if (!patient) throw new Error('Patient not found');

  const note = this.noteRepository.create({
    note_content: data.note,
    doctor,
    patient,
    doctor_id: doctor.user_id,
    patient_id: patient.patient_id,
  });

  return await this.noteRepository.save(note);
}

async getDocuments(patientId: string) {
  return this.docRepository.find({
    where: { patient: { patient_id: patientId } },
  });
}

async getDocumentPath(patientId: string, documentId: string) {
  const doc = await this.docRepository.findOne({
    where: {
      document_id: documentId,
      patient: { patient_id: patientId },
    },
  });

  if (!doc) throw new Error('Document not found');
  return doc.document_path;
}
}