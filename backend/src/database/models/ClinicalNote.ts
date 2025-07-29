import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Generated,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { ICreateClinicalNote } from '../../interfaces/IClinicalNotes';
import { Patient } from './Patient';
import { Doctor } from './Doctor';
@Entity('clinical_notes')
export class ClinicalNotes  implements ICreateClinicalNote{

  @PrimaryGeneratedColumn('uuid')
  @Generated('uuid')
  note_id: string;


  @Column({ type: 'uuid', unique: true })
  public_note_id: string;

  @Column({ type: 'uuid', nullable: false })
  patient_id: string;

  @Column({ type: 'uuid', nullable: false })
  doctor_id: string;

  @Column({ type: 'text', nullable: false })
  note_content: string;

  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @Column({ type: 'boolean', default: false })
  is_deleted: boolean;

  @ManyToOne(()=>Patient, (patient)=>patient.clinicalNotes, {onDelete:'CASCADE'})
  @JoinColumn({name: 'patient_id', referencedColumnName: 'public_patient_id'})
  patient: Patient;

//   @ManyToOne(()=>Doctor, (doctor)=>doctor.clinicalNotes)
   @ManyToOne(()=>Doctor, d=>d.notes)
   @JoinColumn({name: 'doctor_id', referencedColumnName: 'public_doctor_id'})
    doctor: Doctor;
}