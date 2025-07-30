
export const jwtConfig = {
  accessTokenSecret: process.env.JWT_SECRET || 'access-secret-key',
  refreshTokenSecret: process.env.JWT_REFRESH_SECRET || 'refresh-secret-key',
  accessTokenExpiry: '15m',
  refreshTokenExpiry: '7d'
};
