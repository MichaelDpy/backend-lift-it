// File: src/routes/workoutRoutes.js
import express from 'express';
import { addWorkout, getWorkouts } from '../controllers/workoutController.js';
import verifyToken from '../middleware/authMiddleware.js';

const router = express.Router();

// Semua rute di sini dilindungi verifyToken (harus login)
router.post('/', verifyToken, addWorkout); // POST /api/workouts (Simpan)
router.get('/', verifyToken, getWorkouts); // GET /api/workouts (Ambil Data)

export default router;