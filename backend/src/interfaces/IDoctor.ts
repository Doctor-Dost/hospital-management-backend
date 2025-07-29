
export interface IDoctor{
    doctor_id: string;
    user_id: string //doubt ye h ki idhrr uuid aayega ya kya
    name: string;
    specialization: string;
    contact_number: string;
    address: string;
    created_at: Date;
    updated_at: Date;
    is_deleted: boolean;
}

export interface ICreateDoctor {
  user_id: string; 
  name: string;
  specialization: string;
  contact_number?: string;
  address?: string;
}

export interface IUpdateDoctor {
  name?: string;
  specialization?: string;
  contact_number?: string;
  address?: string;
  is_deleted?: boolean;
}