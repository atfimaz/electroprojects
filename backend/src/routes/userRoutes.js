import express from 'express';
import { getUsers, updateProfile, updateUser } from '../controllers/userController.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', requireAuth, requireAdmin, getUsers);
router.put('/profile', requireAuth, updateProfile);
router.put('/:id', requireAuth, requireAdmin, updateUser);

export default router;
