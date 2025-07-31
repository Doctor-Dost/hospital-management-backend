import { Gender } from "../database/enums/Gender";
import { PatientStatus } from "../database/enums/PatientDischargeStatus";

export interface IPatient{
    patient_id: string;
    age: number;
    name: string;
    gender: Gender;
    contact: string;
    address: string;
    reason_for_admittance: string;
    admitted_at: Date;
    
    status: PatientStatus;
    discharged_at: Date;
    assigned_doctor_id: string | null;
    assigned_bed_id: string | null;
    created_at: Date;
    updated_at: Date;
    is_deleted: boolean;
}

export interface ICreatePatient {
  name: string;
  age: number;
  gender: Gender;
  contact: string;
  address?: string;
  reason_for_admittance: string;
  
  status?: PatientStatus; 
  assigned_doctor_id?: string;
  assigned_bed_id?: string;
}

export interface IUpdatePatient {
  name?: string;
  age?: number;
  gender?: Gender;
  contact?: string;
  address?: string;
  reason_for_admittance?: string;
  status?: PatientStatus;
  discharged_at?: Date | null;
  assigned_doctor_id?: string | null;
  assigned_bed_id?: string | null;
  is_deleted?: boolean;
}