

import jwt from 'jsonwebtoken';
import { User } from '../database/models/User';
;
export const generateAccessToken = (user: User) => {
  return jwt.sign(
    { userId: user.user_id, role: user.role }, 
    jwtConfig.accessTokenSecret,
    { expiresIn: '15 min' }
  );
};

export const generateRefreshToken = (user: User) => {
  return jwt.sign(
    { userId: user.user_id, role: user.role }, 
    jwtConfig.refreshTokenSecret,
    { expiresIn: '7d' }
  );
};

export const verifyAccessToken = (token: string) => {
  return jwt.verify(token, jwtConfig.accessTokenSecret);
};

export const verifyRefreshToken = (token: string) => {
  return jwt.verify(token, jwtConfig.refreshTokenSecret);
};

export const jwtConfig = {
  accessTokenSecret: process.env.JWT_SECRET || 'access-secret-key',
  refreshTokenSecret: process.env.JWT_REFRESH_SECRET || 'refresh-secret-key',
  accessTokenExpiry: '15 min',
  refreshTokenExpiry: '7d'
};