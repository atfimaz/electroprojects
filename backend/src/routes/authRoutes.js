import express from 'express';
import { register, login, me, refresh, logout } from '../controllers/authController.js';
import { requireAuth } from '../middleware/auth.js';
import { loginValidator, registerValidator } from '../validators/authValidator.js';

const router = express.Router();

router.post('/register', registerValidator, register);
router.post('/login', loginValidator, login);
router.post('/refresh', refresh);
router.post('/logout', logout);
router.get('/me', requireAuth, me);

export default router;
