

import { AppDataSource } from '../config/database';
import { Patient } from '../database/models/Patient';
import { Bed } from '../database/models/Bed';
import { Doctor } from '../database/models/Doctor';
import { Room } from '../database/models/Room';
import { Between } from 'typeorm';
import { BedStatus } from '../database/enums/BedStatus';

type FilterParams = {
  startDate?: string;
  endDate?: string;
  month?: string;
  year?: string;
};


export const getDashboardData = async (filters: FilterParams) => {
  const patientRepo = AppDataSource.getRepository(Patient);
  const bedRepo = AppDataSource.getRepository(Bed);
  const doctorRepo = AppDataSource.getRepository(Doctor);
  
  const roomRepo = AppDataSource.getRepository(Room);

  const today = new Date();
  const startOfToday = new Date(today.setHours(0, 0, 0, 0));
  const endOfToday = new Date(today.setHours(23, 59, 59, 999));

  const startOfWeek = new Date();
  startOfWeek.setDate(today.getDate() - today.getDay());
  startOfWeek.setHours(0, 0, 0, 0);

  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

  const admittedToday = await patientRepo.count({
    where: {
      admitted_at: Between(startOfToday, endOfToday),
    },
  });

  const dischargedToday = await patientRepo.count({
    where: {
      discharged_at: Between(startOfToday, endOfToday),
    },
  });

  const totalAdmissionsThisWeek = await patientRepo.count({
    where: {
      admitted_at: Between(startOfWeek, new Date()),
    },
  });

  const totalAdmissionsThisMonth = await patientRepo.count({
    where: {
      admitted_at: Between(startOfMonth, new Date()),
    },
  });

  const allBeds = await bedRepo.find();
  const availableBeds = allBeds.filter(b => b.status === BedStatus.AVAILABLE).length;
  const occupiedBeds = allBeds.length - availableBeds;

  const totalDoctors = await doctorRepo.count();

  
  const totalRooms = await roomRepo.count({ where: { is_deleted: false } });

  const topDoctors = await patientRepo
    .createQueryBuilder('patient')
    .select('patient.assigned_doctor_id', 'doctorId')
    .addSelect('COUNT(*)', 'patient_count')
    .where('patient.assigned_doctor_id IS NOT NULL')
    .groupBy('patient.assigned_doctor_id')
    .orderBy('patient_count', 'DESC')
    .limit(5)
    .getRawMany();

  const doctorDetails = await Promise.all(
    topDoctors.map(async d => {
      const doc = await doctorRepo.findOne({
        where: { doctor_id: d.doctorId },
        select: ['doctor_id', 'name', 'specialization'],
      });
      return {
        doctor_id: doc?.doctor_id,
        name: doc?.name,
        specialization: doc?.specialization,
        patientCount: +d.patient_count,
      };
    }),
  );

  const trendData = await patientRepo
    .createQueryBuilder('patient')
    .select("TO_CHAR(patient.admitted_at, 'YYYY-MM')", 'month')
    .addSelect('COUNT(*)', 'count')
    .groupBy('month')
    .orderBy('month', 'ASC')
    .getRawMany();

  const recordsForExport = await patientRepo
    .createQueryBuilder('patient')
    .leftJoinAndSelect('patient.assignedDoctor', 'doctor')
    .leftJoinAndSelect('patient.assignedBed', 'bed')
    .select([
      'patient.patient_id',
      'patient.name',
      'patient.admitted_at',
      'patient.discharged_at',
      'doctor.name',
      'bed.bed_number',
    ])
    .getMany();

  const csvRecords = recordsForExport.map(p => ({
    patientId: p.patient_id,
    name: p.name,
    admittedAt: p.admitted_at?.toISOString(),
    dischargedAt: p.discharged_at?.toISOString() ?? '',
    doctorName: p.assignedDoctor?.name ?? '',
    bedNumber: p.assignedBed?.bed_number ?? '',
  }));

  return {
    cards: {
      admittedToday,
      dischargedToday,
      totalAdmissionsThisWeek,
      totalAdmissionsThisMonth,
      availableBeds,
      occupiedBeds,
      totalBeds: allBeds.length,
      totalDoctors,
      totalRooms,
    },
    charts: {
      monthlyAdmissions: trendData,
      topDoctors: doctorDetails,
    },
    recordsForExport: csvRecords,
  };
};
