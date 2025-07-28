import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Generated,
  OneToOne,
  OneToMany
  
} from 'typeorm';

import {UserRole} from '../../database/enums/UserRole';
import {IUser} from '../../interfaces/IUser';
import { Doctor } from './Doctor';
import { PatientDocument } from './PatientDocument';

@Entity('users')
export class User implements IUser{

@PrimaryGeneratedColumn('uuid')
@Generated('uuid')
user_id!: number;

@Column({ type: 'varchar', length: 255 })
username!: string;

@Column({ type: 'varchar', length: 255, nullable: false, select: false })
password_hash!: string;

@Column({ type: 'varchar', length: 255, unique: true, nullable: false })
email!: string;

@Column({
type: 'enum',
enum: UserRole,
nullable: false,
default: UserRole.ADMIN,
})
role: UserRole;

@CreateDateColumn() 
createdAt!: Date;

@UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
updated_at!: Date;

@Column({ type: 'boolean', default: false })
is_deleted!: boolean;

@OneToOne(()=> Doctor, (doctor)=>doctor.user_id)
doctor: Doctor;

@OneToMany(()=>PatientDocument, (document)=>document.uploaded_by_user_id)
uploadedDocuments: PatientDocument[];
}