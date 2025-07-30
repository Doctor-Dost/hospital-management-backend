import { DataSource } from 'typeorm';
import { ClinicalNotes } from '../database/models/ClinicalNote';
import { Bed } from '../database/models/Bed';
import { Doctor } from '../database/models/Doctor';
import { Patient } from '../database/models/Patient';
import { Room } from '../database/models/Room';
import { User } from '../database/models/User';
import { PatientDocument } from '../database/models/PatientDocument';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME || 'myuser',
  password: process.env.DB_PASSWORD || 'mypassword',
  database: process.env.DB_NAME || 'hospital_management_new',
  synchronize: process.env.TYPEORM_SYNCHRONIZE === 'true' || true,
  logging: process.env.TYPEORM_LOGGING === 'true' || false,
  entities: [ClinicalNotes, Bed, Doctor, Patient, Room, User, PatientDocument],
  migrations: [],
  subscribers: [],
});

export const initializeDatabase = async (): Promise<void> => {
  try {
    await AppDataSource.initialize();
    console.log('Database connection initialized successfully');
  } catch (error) {
    console.error('Error during database initialization:', error);
    throw error;
  }
}; 