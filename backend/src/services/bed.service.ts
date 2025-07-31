
import { AppDataSource } from '../config/database';
import { Service } from 'typedi';
import { Bed } from '../database/models/Bed';
import { Room } from '../database/models/Room';
import { Patient } from '../database/models/Patient';
import { BedStatus } from '../database/enums/BedStatus';
import { PatientDischargeStatus } from '../database/enums/PatientDischargeStatus';

@Service()
export class BedService {
  private bedRepo = AppDataSource.getRepository(Bed);
  private roomRepo = AppDataSource.getRepository(Room);
  private patientRepo = AppDataSource.getRepository(Patient);


  async addBedToRoom(room_id: string, bedData: Partial<Bed>) {
    const room = await this.roomRepo.findOneBy({ room_id });
    if (!room) {
        throw new Error('Room not found');
    }

    const bed = this.bedRepo.create({
      bed_number: bedData.bed_number,
      room_id: room.room_id,
      status: BedStatus.AVAILABLE,
    });

    return await this.bedRepo.save(bed);
  }

  
  async getBedsByRoom(room_id: string) {
    const room = await this.roomRepo.findOne({where: { room_id },relations: ['beds', 'beds.assignedPatient']});

    if (!room){
         throw new Error('Room not found');
    }
    return room.beds;
  }

  async getAvailableBedsByRoom(room_id: string) {

    return await this.bedRepo.find({where: {room_id,status: BedStatus.AVAILABLE, is_deleted: false,}});
  }

 
  async assignBedToPatient(bed_id: string, patient_id: string) {
    const bed = await this.bedRepo.findOne({ where: { bed_id },relations: ['assignedPatient']});

    const patient = await this.patientRepo.findOneBy({ patient_id });

    if (!bed) {
        throw new Error('Bed not found');
    }
    if (!patient) {
        throw new Error('Patient not found');
    }
    if (bed.status !== BedStatus.AVAILABLE) throw new Error('Bed is not available');
    if (patient.assigned_bed_id) throw new Error('Patient already has a bed assigned');

  
    bed.assignedPatient = patient;
    bed.status = BedStatus.OCCUPIED;
    patient.assigned_bed_id = bed.bed_id;

    await this.bedRepo.save(bed);
    return await this.patientRepo.save(patient);
  }

 
  async dischargePatient(patient_id: string) {
    const patient = await this.patientRepo.findOne({where: { patient_id },relations: ['assignedBed']});

    if (!patient) throw new Error('Patient not found');
    if (!patient.assignedBed) throw new Error('Patient has no bed assigned');

    const bed = await this.bedRepo.findOneBy({ bed_id: patient.assignedBed.bed_id})
    if(!bed) throw new Error('Bed not found')

    bed.status = BedStatus.AVAILABLE;
    bed.assignedPatient = null; //ya to null ho skta h ya koi patient value

    patient.assigned_bed_id = null;
   
    patient.discharge_status = PatientDischargeStatus.DISCHARGED;

    await this.bedRepo.save(bed);
    return await this.patientRepo.save(patient);
  }
}
