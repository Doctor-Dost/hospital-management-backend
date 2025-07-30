import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Generated,
  OneToMany,
} from 'typeorm';

import {IRoom} from '../../interfaces/IRoom'
import { Bed } from './Bed';

@Entity('rooms')
export class Room implements IRoom{

  @PrimaryGeneratedColumn('uuid')
  @Generated('uuid')
  room_id: string;

  // @Column({ type: 'uuid', unique: true })
  // public_room_id: string;

  @Column({ type: 'varchar', length: 50, unique: true, nullable: false })
  room_number: string;

  @Column({ type: 'varchar', length: 100, nullable: false })
  ward_name: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  room_type: string;

  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updated_at: Date;

  @Column({ type: 'boolean', default: false })
  is_deleted: boolean;

  @OneToMany(()=>Bed, (bed)=>bed.room)
  beds: Bed[];
}