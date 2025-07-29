import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Generated,
  ManyToOne,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import{ Gender} from '../enums/Gender'
import { PatientDischargeStatus } from '../enums/PatientDischargeStatus';
import {IPatient} from '../../interfaces/IPatient'
import { Doctor } from './Doctor';
import { Bed } from './Bed';

// import { ClinicalNote } from './ClinicalNote';
import { ClinicalNotes } from './ClinicalNote';
import { PatientDocument } from './PatientDocument';

@Entity('patients')
export class Patient implements IPatient {
  @PrimaryGeneratedColumn('uuid')
  @Generated('uuid')
  patient_id: string;

  @Column({ type: 'uuid', unique: true })
  public_patient_id: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @Column({ type: 'int', nullable: false })
  age: number;

  @Column({ type: 'enum', enum: Gender, nullable: false })
  gender: Gender;

  @Column({ type: 'varchar', length: 20, nullable: false })
  contact: string;

  @Column({ type: 'text', nullable: true })
  address: string;

  @Column({ type: 'text', nullable: false })
  reason_for_admittance: string;

  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  admitted_at: Date;

   @Column({
    type: 'enum',
    enum: PatientDischargeStatus,
    nullable: false,
    default: PatientDischargeStatus.ADMITTED,
  })
  discharge_status: PatientDischargeStatus;

  @Column({ type: 'timestamp', nullable: true })
  discharged_at: Date 

  @Column({ type: 'uuid', nullable: true })
  assigned_doctor_id: string | null;

  @Column({ type: 'uuid', unique: true, nullable: true })
  assigned_bed_id: string | null;

  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updated_at: Date;

  @Column({ type: 'boolean', default: false })
  is_deleted: boolean;

  @ManyToOne(()=>Doctor, (doctor)=>doctor.assignedPatients, {nullable:true, onDelete:'SET NULL'})
  @JoinColumn({name:'assigned_doctor_id', referencedColumnName: 'public_doctor_id'})
  assignedDoctor: Doctor;

  @OneToOne(()=>Bed, (bed)=>bed.assignedPatient, {nullable:true, onDelete:'SET NULL'})
  @JoinColumn({name:'assigned_bed_id', referencedColumnName:'public_bed_id'})
  assignedBed: Bed;

  @OneToMany(()=>ClinicalNotes, (note)=>note.patient_id)
  clinicalNotes: ClinicalNotes[]

  @OneToMany(()=>PatientDocument,(document)=>document.patient)
  documents: PatientDocument[];
}