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
@Entity('clinical_notes')
export class ClinicalNotes  implements ICreateClinicalNote{

  @PrimaryGeneratedColumn('uuid')
  @Generated('uuid')
  note_id: string;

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
}