import { UserRole } from "../database/enums/UserRole";

export interface IUser{
    user_id: string;
    public_user_id: string;
    username: string;
    password_hash: string;
    email: string;
    role: UserRole;
    createdAt: Date;
    updated_at: Date
}

export interface ICreateUser {
  username: string;
  password_hash: string;
  email: string;
  role: UserRole;
}

export interface IUpdateUser {
  username?: string;
  password_hash?: string; 
  email?: string;
  role?: UserRole;
  is_deleted?: boolean;
}