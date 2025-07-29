export interface IClinicalNote {
  note_id: string;
  patient_id: string; 
  doctor_id: string; 
  note_content: string;
  created_at: Date;
  is_deleted: boolean;
  
}

export interface ICreateClinicalNote {
  patient_id: string;
  doctor_id: string;
  note_content: string;
}

export interface IUpdateClinicalNote {
  note_content?: string;
  is_deleted?: boolean;
}