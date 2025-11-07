import express from 'express';
import cors from 'cors';
import { AuthController } from './controllers/auth.controller';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const authController = new AuthController();

// Auth routes
app.post('/api/auth/register', (req, res) => authController.register(req, res));
app.post('/api/auth/login', (req, res) => authController.login(req, res));

// 2FA routes
app.post('/api/2fa/setup', (req, res) => authController.setup2FA(req, res));
app.post('/api/2fa/verify', (req, res) => authController.verify2FA(req, res));
app.post('/api/2fa/validate', (req, res) => authController.validate2FA(req, res));
app.post('/api/2fa/disable', (req, res) => authController.disable2FA(req, res));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});