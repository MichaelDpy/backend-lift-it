// File: backend/index.js
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors'; // 👈 1. Import ini
import db from './src/config/db.js';
import authRoutes from './src/routes/authRoutes.js';
import workoutRoutes from './src/routes/workoutRoutes.js';
import userRoutes from './src/routes/userRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // 👈 2. WAJIB: Izinkan semua domain akses backend
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/workouts', workoutRoutes);
app.use('/api/users', userRoutes);

// Test Route (Cek server nyala/nggak)
app.get('/', (req, res) => {
  res.send('Server Backend LIFTIT Jalan Bos! 🚀');
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});