

import { AppDataSource } from '../config/database';
import { User } from '../database/models/User';
import { hashPassword } from './password';
import { UserRole } from '../database/enums/UserRole';

export const createDefaultAdmin = async () => {
  const userRepo = AppDataSource.getRepository(User);
  const adminExists = await userRepo.findOneBy({ role: UserRole.ADMIN });

  if (!adminExists) {
    const admin = userRepo.create({
      email: 'admin@doctordost.com',
      password: await hashPassword('Admin@123'),
      role: UserRole.ADMIN,
    });
    await userRepo.save(admin);
    console.log('Default admin created');
  }
};
