
import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { LoginDto } from '../shared/dtos/auth.dto';
import { jwtConfig } from '../utils/jwt';
import jwt from 'jsonwebtoken';

export class AuthController {
  constructor(private authService: AuthService) {}

  async login(req: Request, res: Response) {
    try {
      const body: LoginDto = req.body;
      const { accessToken, refreshToken, user } = await this.authService.login(body);

      res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        sameSite: 'strict',
        maxAge: 2 * 24 * 60 * 60 * 1000, // 2 days
      });

      return res.status(200).json({
        message: 'Login successful',
        accessToken,
        user: {
          id: user.user_id,
          email: user.email,
          role: user.role,
          needs_password_update: user.needs_password_update,
        },
      });
    } catch (error: any) {
      console.error('Login error:', error);
      return res.status(401).json({ error: error.message || 'Login failed' });
    }
  }

  registerDoctor = async (req: Request, res: Response) => {
    try {
      const result = await this.authService.registerDoctor(req.body);
      res.json(result);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };

  resetPassword = async (req: Request, res: Response) => {
    try {
      const result = await this.authService.resetPassword(req.body);
      res.status(200).json(result);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  };

  refreshToken = async (req: Request, res: Response) => {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({ error: 'Refresh token missing' });
    }

    try {
      const payload = jwt.verify(refreshToken, jwtConfig.refreshTokenSecret);

      if (typeof payload === 'string' || !('userId' in payload)) {
        return res.status(403).json({ error: 'Invalid token payload' });
      }

      const newAccessToken = jwt.sign(
        { userId: payload.userId },
        jwtConfig.accessTokenSecret as string,
        { expiresIn: '7h' }
      );

      return res.status(200).json({ accessToken: newAccessToken });
    } catch (err) {
      console.error('Invalid refresh token', err);
      return res.status(403).json({ error: 'Invalid refresh token' });
    }
  };
}
