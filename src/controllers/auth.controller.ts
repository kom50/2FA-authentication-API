import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  async register(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      console.log(`🚀 ~ AuthController ~ register ~  { email, password }:`, { email, password })
      const user = await this.authService.registerUser(email, password);
      res.status(201).json({ userId: user.id });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const result = await this.authService.loginUser(email, password);
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async setup2FA(req: Request, res: Response) {
    try {
      const { userId } = req.body;
      const result = await this.authService.setup2FA(userId);
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async verify2FA(req: Request, res: Response) {
    try {
      const { userId, token } = req.body;
      const isValid = await this.authService.verify2FA(userId, token);
      if (isValid) {
        res.json({
          success: true,
          message: '2FA enabled successfully',
        });
      } else {
        res.status(400).json({
          success: false,
          error: 'Invalid token',
        });
      }
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async validate2FA(req: Request, res: Response) {
    try {
      const { userId, token } = req.body;
      const isValid = await this.authService.validate2FA(userId, token);
      res.json({
        success: isValid,
        message: isValid ? 'Token is valid' : 'Invalid token',
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async disable2FA(req: Request, res: Response) {
    try {
      const { userId } = req.body;
      await this.authService.disable2FA(userId);
      res.json({
        success: true,
        message: '2FA disabled successfully',
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}