import { Service } from 'typedi';
import { Repository } from 'typeorm';
import { User } from '../database/models/User';
import { Doctor } from '../database/models/Doctor';
import { AppDataSource } from '../config/database';
import { LoginDto, RegisterDoctorDto, ResetPasswordDto } from '../shared/dtos/auth.dto';
import { comparePassword, generateTemporaryPassword, hashPassword } from '../utils/password';
import { generateAccessToken, generateRefreshToken } from '../utils/jwt';
import { UserRole } from '../database/enums/UserRole';
import { sendDoctorWelcomeEmail } from '../utils/emailService';

@Service()
export class AuthService {
  private userRepo: Repository<User> = AppDataSource.getRepository(User);
  private doctorRepo: Repository<Doctor> = AppDataSource.getRepository(Doctor);


async login({ email, password }: LoginDto) {
  console.log("LOGIN PAYLOAD =>", { email, password });

  if (!password) throw new Error("Password is required");

  // Explicitly select the password since it's likely marked with select: false
  const user = await this.userRepo.findOne({
    where: { email },
    select: ['user_id', 'email', 'password', 'role'],
  });

  if (!user) throw new Error('User not found');


  if(user?.role === UserRole.ADMIN){

    const valid = await comparePassword(password, user.password);
    if(!valid) throw new Error('Invalid Credentials');
 
    user.needs_password_update = false;
    
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    return { accessToken, refreshToken, user };

  }


  console.log("USER FOUND =>", { userId: user.user_id, hashedPassword: user.password });

  if (!user.password) throw new Error("User has no password set");

  const valid = await comparePassword(password, user.password);
  if (!valid) throw new Error('Invalid credentials');

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  return { accessToken, refreshToken, user };
}



  async registerDoctor({ name, email, specialization, contact_number, address }: RegisterDoctorDto) {
    const tempPassword = generateTemporaryPassword();
    const hashedPassword = await hashPassword(tempPassword);

    const user = this.userRepo.create({
      email,
      password: hashedPassword,
      role: UserRole.DOCTOR,
      needs_password_update: true,
    });

    await this.userRepo.save(user);

    const doctor = this.doctorRepo.create({
      name,
      specialization,
      user,
      contact_number,
      address
    });

    console.log(tempPassword)

    await this.doctorRepo.save(doctor);

    await sendDoctorWelcomeEmail(email, user.email, tempPassword);

    return { doctor };
  }

  async resetPassword({ userId, oldPassword, newPassword }: ResetPasswordDto) {

    const user = await this.userRepo.findOne({
      where: { user_id : userId},
      select: ['user_id', 'email', 'password', 'role'],
    });
    // const user = await this.userRepo.findOneBy({ user_id: userId });
    if (!user) throw new Error('User not found');

    const valid = await comparePassword(oldPassword, user.password);
    if (!valid) throw new Error('Incorrect old password');

    user.password = await hashPassword(newPassword);
    user.needs_password_update = false;

    await this.userRepo.save(user);
    return { message: 'Password updated successfully' };
  }

  getUserById(userId: string) {
  return this.userRepo.findOneBy({ user_id: userId });
}

}
