import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Generated,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { IPatientDocument } from '../../interfaces/IPatientDocument';
import { Patient } from './Patient';
import { User } from './User';

@Entity('patient_documents')
export class PatientDocument  implements IPatientDocument{
  @PrimaryGeneratedColumn('uuid')
  @Generated('uuid')
  document_id: string;

  @Column({ type: 'uuid', unique: true })
  public_document_id: string;

  @Column({ type: 'uuid', nullable: false })
  patient_id: string;

  @Column({ type: 'varchar', length: 255, nullable: false })
  document_name: string;

  @Column({ type: 'text', nullable: false })
  document_path: string;

  @Column({ type: 'uuid', nullable: false })
  uploaded_by_user_id: string;

  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  uploaded_at: Date;

  @Column({ type: 'boolean', default: false })
  is_deleted: boolean;

  @ManyToOne(()=>Patient,(patient)=>patient.documents, {onDelete:'CASCADE'})
  @JoinColumn({name: 'patient_id', referencedColumnName:'public_patient_id'})
  patient: Patient;

  @ManyToOne(()=>User, (user)=>user.uploadedDocuments, {onDelete:'SET NULL'})
  @JoinColumn({name: 'uploaded_by_user_id', referencedColumnName: 'public_user_id'})
  uploadedBy: User;
}