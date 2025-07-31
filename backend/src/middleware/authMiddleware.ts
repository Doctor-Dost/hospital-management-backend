


import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { jwtConfig } from '../config/jwt';
import { UserRole } from '../database/enums/UserRole';

export interface CustomRequest extends Request {
  user?: {
    userId: string;
    role: UserRole;
  };
}

export const AuthMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader || !authHeader.startsWith('Bearer '))
    return res.status(401).json({ error: 'No token provided' });

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, jwtConfig.accessTokenSecret) as {
      userId: string;
      role: UserRole;
    };

    (req as CustomRequest).user = decoded; 
     // make sure req.user exists in types
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Invalid or expired token' });
  }

// export const AuthMiddleware = (req: Request, res: Response, next: NextFunction) => {
//   const authHeader = req.headers['authorization'];
//   if (!authHeader || !authHeader.startsWith('Bearer '))
//     return res.status(401).json({ error: 'No token provided' });

//   const token = authHeader.split(' ')[1];
//   try {
//     const decoded = jwt.verify(token, jwtConfig.accessTokenSecret) as {
//       id: string;           // <-- correct field
//       role: UserRole;
//     };

//     (req as CustomRequest).user = {
//       userId: decoded.id,   // ✅ Map correctly
//       role: decoded.role,
//     };

//     next();
//   } catch (err) {
//     return res.status(403).json({ error: 'Invalid or expired token' });
//   }


};






