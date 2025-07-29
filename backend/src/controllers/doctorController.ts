import { Router, Request, Response } from 'express';
import { AppDataSource } from '../config/database'; 
import { User } from '../database/models/User'; 
import { Doctor } from '../database/models/Doctor'; 
import { UserRole } from '../database/enums/UserRole'; 
import { hashPassword } from '../utils/authUtils'; 
import { authenticationToken, authorizeRoles } from '../middleware/authMiddleware'; 
import { Admin } from 'typeorm';

const doctorRoute = Router();

doctorRoute.post('/', authenticationToken, authorizeRoles([UserRole.ADMIN, UserRole.DOCTOR]),
async (req: Request, res: Response) => {
    const {name, email, specialization, contact_number, address} = req.body;

     if (!name || !email || !specialization) {
      return res.status(400).json({ message: 'Name, email, and specialization are required.' });
    }

    const queryRunner = AppDataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();


    try{
        const userRepository = queryRunner.manager.getRepository(User);
      const doctorRepository = queryRunner.manager.getRepository(Doctor);

       const existingUser = await userRepository.findOne({
        where: { email, is_deleted: false },
        select: ['user_id']
      });
      if (existingUser) {
        await queryRunner.rollbackTransaction();
        return res.status(409).json({ message: 'Email already registered.' });
      }

    //   creating temporary password for user
      const tempPassword = Math.random().toString(36).slice(-8);
      const hashedPassword = await hashPassword(tempPassword);

    //   user account for doctor

     const newUser = userRepository.create({
        username: email,
        email,
        password_hash: hashedPassword,
        role: UserRole.DOCTOR,
        needs_password_update: true, 
        is_deleted: false,
      });
      await userRepository.save(newUser);

    

         const newDoctor = doctorRepository.create({
        user_id: newUser.user_id, 
        name,
        specialization,
        contact_number: contact_number || null,
        address: address || null,
        is_deleted: false,
      });
      await doctorRepository.save(newDoctor);

      await queryRunner.commitTransaction();

       console.log(`Doctor created: ${email}. Temporary Password: ${tempPassword}`);

      res.status(201).json({
        message: 'Doctor account created successfully. Credentials sent to doctor (simulated).',
        doctor: {
          id: newDoctor.doctor_id,
          name: newDoctor.name,
          email: newUser.email,
          role: newUser.role,
          initialPassword: tempPassword, 
        },
      });

    }catch(error){
        await queryRunner.rollbackTransaction();
        console.error('Error in adding doctor:', error);
        res.status(500).json({message: 'internal server error'})
    }finally{
        await queryRunner.release();
    }
}

);

doctorRoute.get('/', authenticationToken, authorizeRoles([UserRole.ADMIN, UserRole.DOCTOR]),
async (req: Request, res: Response)=>{
    try{
        const doctorRepository = AppDataSource.getRepository(Doctor);
      const doctors = await doctorRepository.find({ relations: ['user'] });

      res.status(200).json(doctors.map(doctor => ({
        doctor_id: doctor.doctor_id,
        name: doctor.name,
        specialization: doctor.specialization,
        contact_number: doctor.contact_number,
        address: doctor.address,
        user_email: doctor.user ? doctor.user.email : null,
      })));
    }catch(error){
        console.error('Error fetching doctors:', error);
      res.status(500).json({ message: 'Internal server error.' });
    }
})


export default doctorRoute;