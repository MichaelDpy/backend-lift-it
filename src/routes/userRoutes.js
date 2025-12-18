// File: src/routes/userRoutes.js
import express from 'express';
import { getUserProfile, updateUserProfile } from '../controllers/userController.js';
import verifyToken from '../middleware/authMiddleware.js';

const router = express.Router();

// Semua route di sini butuh login (verifyToken)
router.get('/me', verifyToken, getUserProfile);    // Ambil data diri
router.put('/me', verifyToken, updateUserProfile); // Update data diri

export default router;