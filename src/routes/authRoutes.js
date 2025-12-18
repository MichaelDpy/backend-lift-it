// File: src/routes/authRoutes.js
import express from 'express';
// 👇 Import login juga
import { register, login } from '../controllers/authController.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login); // 👈 Tambah route login ini

export default router;