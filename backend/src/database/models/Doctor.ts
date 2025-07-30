import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Generated,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';

import {IDoctor} from '../../interfaces/IDoctor'
import { User } from './User';
import { Patient } from './Patient';
import { ClinicalNotes } from './ClinicalNote';

@Entity('doctors')
export class Doctor implements IDoctor{


@PrimaryGeneratedColumn('uuid')
@Generated('uuid')
doctor_id: string;

// @Column({
//   type: 'uuid',
//   unique: true,
//   default: () => 'uuid_generate_v4()',
// })
// public_doctor_id: string;

@Column({ type: 'uuid', unique: true, nullable: false })
user_id: string;

@Column({ type: 'varchar', length: 255, nullable: false })
name: string;

@Column({ type: 'varchar', length: 255, nullable: false })
specialization: string;

@Column({ type: 'varchar', length: 20, nullable: true })
contact_number: string;

@Column({ type: 'text', nullable: true })
address: string;

@CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
created_at: Date;

@UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
updated_at: Date;

@Column({ type: 'boolean', default: false })
is_deleted: boolean;

@OneToOne(()=>User, (user)=>user.doctor, {onDelete:'CASCADE'})
@JoinColumn({name: 'user_id', referencedColumnName: 'user_id'})
user:User;

@OneToMany(()=>Patient, (patient)=>patient.assignedDoctor)
assignedPatients: Patient[]

@OneToMany(()=>ClinicalNotes, note => note.doctor)
notes: ClinicalNotes;
}



