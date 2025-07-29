// import { Router } from "express";
import { Router, Request, Response } from 'express';
import { AppDataSource } from '../config/database'; 
import { User } from '../database/models/User'; 
import { hashPassword, comparePasswords, generateToken } from '../utils/authUtils'; 
import { UserRole } from '../database/enums/UserRole'; 
import { authenticationToken } from '../middleware/authMiddleware';


const authRouter = Router();

authRouter.post('/login', async (req:Request, res: Response)=>{
    const {email, password} = req.body;

    if(!email || !password){
        return res.status(400).json({message: 'Email Password required'})
    }

    try {
        const userRepository = AppDataSource.getRepository(User);
        const user = await userRepository.findOne({
            where: {email, is_deleted: false},
            select: ['user_id', 'email', 'password_hash', 'needs_password_update','role']
        });

        if(!user || !(await comparePasswords(password, user.password_hash))){
            return res.status(401).json({ message: 'Invalid credentials'});

        }

        const token = generateToken({userId: user.user_id, role:user.role});

        if(user.role === UserRole.DOCTOR && user.needs_password_update){
            return res.status(200).json({
                message: 'login successful. Update password now',
                token,
                user: {
                    userId: user.user_id,
                    email: user.email,
                    role: user.role,
                    needsPasswordUpdate: true,
                },
            });
        }

         res.status(200).json({
      message: 'Login successful.',
      token,
      user: {
        userId: user.user_id,
        email: user.email,
        role: user.role,
        needsPasswordUpdate: false,
      },
    });


        
    }catch(error){
        console.error('Login error:', error);
        res.status(500).json({message: 'internal server error'})
    }
});

// idhr pe ab doctor ka password update

authRouter.post('/update-password', authenticationToken, async (req: Request, res: Response) => {
    const {newPassword } = req.body;
    const userId = req.user?.userId;

    if(!userId || !newPassword){
        return res.status(400).json({message: 'New password is required'})
    }

    try {
    const userRepository = AppDataSource.getRepository(User);
    const user = await userRepository.findOneBy({ user_id: userId });

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    user.password_hash = await hashPassword(newPassword);
    user.needs_password_update = false; 
    await userRepository.save(user);

    res.status(200).json({ message: 'Password updated successfully.' });

  } catch (error) {
    console.error('Password update error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }

})

export default authRouter;