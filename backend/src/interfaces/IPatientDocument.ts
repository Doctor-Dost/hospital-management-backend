export interface IPatientDocument {
  document_id: string;
  patient_id: string; 
  document_name: string;
  document_path: string;
  uploaded_by_user_id: string; 
  uploaded_at: Date;
  is_deleted: boolean;
  
}

export interface ICreatePatientDocument {
  patient_id: string;
  document_name: string;
  document_path: string;
  uploaded_by_user_id: string;
}

export interface IUpdatePatientDocument {
  document_name?: string;
  document_path?: string;
  is_deleted?: boolean;
}