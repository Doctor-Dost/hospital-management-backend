

import jwt from 'jsonwebtoken';
import { User } from '../database/models/User';
import { jwtConfig } from '../config/jwt'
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
