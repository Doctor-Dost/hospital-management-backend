import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Generated,
  ManyToOne,
  JoinColumn,
  OneToOne,
} from 'typeorm';

import {BedStatus} from '../../database/enums/BedStatus'
import {IBed} from '../../interfaces/IBeds'
import { Room } from './Room';
import { Patient } from './Patient';

@Entity('beds')
export class Bed implements IBed {
  @PrimaryGeneratedColumn('uuid')
  @Generated('uuid')
  bed_id: string;

  // @Column({ type: 'uuid', unique: true })
  // public_bed_id: string;

  @Column({ type: 'uuid', nullable: false })
  room_id: string;

  @Column({ type: 'varchar', length: 50, nullable: false })
  bed_number: string;

  @Column({
    type: 'enum',
    enum: BedStatus,
    nullable: false,
    default: BedStatus.AVAILABLE,
  })
  status: BedStatus;

  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updated_at: Date;

  @Column({ type: 'boolean', default: false })
  is_deleted: boolean;

  @ManyToOne(()=>Room, (room)=>room.beds, {onDelete:'RESTRICT'})
  @JoinColumn({name: 'room_id', referencedColumnName:'room_id'})
  room:Room;

  @OneToOne(()=>Patient, (patient)=>patient.assigned_bed_id, {nullable:true})
  assignedPatient: Patient | null;
}