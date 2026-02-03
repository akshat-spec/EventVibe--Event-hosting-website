import { Router } from 'express';
import { register, login, logout, updateRole } from '../controllers/authController.js';
import { authenticate } from '../middlewares/authMiddleware.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.patch('/role', authenticate, updateRole);

export default router;
