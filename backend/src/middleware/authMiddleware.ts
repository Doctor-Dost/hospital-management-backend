import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/authUtils'; 
import { UserRole } from '../database/enums/UserRole'; 
import { AppDataSource } from '../config/database'; 
import { User } from '../database/models/User'; 



declare module 'express-serve-static-core' {
    interface Request {
        user?: {
            userId: string;
            role: UserRole;
        };
    }
}

export const authenticationToken = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];


    if(token == null){
        return res.status(403).json({message: 'Authentication token required'});

    }

    const payload = verifyToken(token);
    if(!payload){
        return res.status(403).json({message: 'invalid or expired token'})
    }
    req.user = payload;
    next();
};

export const authorizeRoles = (roles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden: Insufficient permissions' });
    }
    next();
  };
};

export const checkedPasswordUpdateRequired = async (req: Request, res: Response, next: NextFunction) => {

    if(!req.user){
        return res.status(401).json({message: 'Authentication required'});

    }

    try{
        const userRepository = AppDataSource.getRepository(User);
        const user = await userRepository.findOne({
            where: {user_id: req.user.userId},
            select: ["needs_password_update"]
        });

        
        if (!user) {
            return res.status(404).json({ message: 'user not found.' });
        }

        if (user.needs_password_update) {
            
            return res.status(412).json({ message: 'Password update required. Please set a new password.' });
        }

        next();
    }catch(error){
        console.error("error checkingpassword update", error);
        res.status(500).json({ message: 'Internal server error during password check.' });
    }
}