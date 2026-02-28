import express from 'express';
import { register, login } from '../controllers/authController';

const router = express.Router();

// Public Routes
router.post('/signup', register);
router.post('/login', login);

export default router;