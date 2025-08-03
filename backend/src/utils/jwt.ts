

import jwt from 'jsonwebtoken';
import { User } from '../database/models/User';
;

// export const generateAccessToken = (user: User) => {
//   return jwt.sign(
//     { id: user.user_id, role: user.role },
//     jwtConfig.accessTokenSecret,
//     { expiresIn: '15m' }
//   );
// };

// export const generateRefreshToken = (user: User) => {
//   return jwt.sign(
//     { id: user.user_id, role: user.role},
//     jwtConfig.refreshTokenSecret,
//     { expiresIn: '7d' }
//   );
// };

export const generateAccessToken = (user: User) => {
  return jwt.sign(
    { userId: user.user_id, role: user.role }, // ✅ changed from 'id' to 'userId'
    jwtConfig.accessTokenSecret,
    { expiresIn: '15m' }
  );
};

export const generateRefreshToken = (user: User) => {
  return jwt.sign(
    { userId: user.user_id, role: user.role }, // ✅ same change here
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
  accessTokenExpiry: '15m',
  refreshTokenExpiry: '7d'
};