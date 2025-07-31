
import { Gender } from "../../database/enums/Gender";
import { PatientStatus } from "../../database/enums/PatientDischargeStatus";

export interface CreatePatientDto {
  name: string;
  age: number;
  gender: Gender;
  address: string;
  contact: string;
  reasonForAdmittance: string;
  assignedDoctorId: string;
  // assignedBedId: string;
  admissionDate: string;
}


export interface UpdatePatientStatusDto {
  status: PatientStatus;
  dischargeDate?: string;
}


export interface AddClinicalNoteDto {
  note: string;
}
