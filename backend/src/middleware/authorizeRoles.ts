

import { Response, NextFunction } from 'express';
import { UserRole } from '../database/enums/UserRole';
import { CustomRequest } from './authMiddleware';

export const authorizeRoles = (...allowedRoles: UserRole[]) => {
  return (req: CustomRequest, res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user ) {
      return res.status(401).json({ error: 'Unauthorized: No user found' });
    }

    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({ error: 'Forbidden: Insufficient role' });
    }

    next();
  };
};
