// File: src/controllers/authController.js
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../config/db.js';

// --- REGISTER (UPDATE LENGKAP) ---
export const register = async (req, res) => {
  // 1. Terima semua data dari req.body (Sesuai key dari Frontend Daftar.jsx)
  const { 
    username, email, password, // Data Akun
    jenisKelamin, usia, berat, tinggi, aktivitas, tujuan, targetBerat // Data Fisik
  } = req.body;

  try {
    // Cek email
    const userCheck = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    if (userCheck.rows.length > 0) {
      return res.status(400).json({ msg: 'Email sudah terdaftar!' });
    }

    // Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 2. Query Insert yang disesuaikan
    const newUser = await db.query(
      `INSERT INTO users (
        username, email, password, 
        gender, age, weight, height, activity_level, goal, target_weight
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) 
      RETURNING *`,
      [
        username, email, hashedPassword,
        jenisKelamin, usia, berat, tinggi, aktivitas, tujuan, targetBerat
      ]
    );

    res.status(201).json({
      msg: 'Registrasi Berhasil!',
      user: newUser.rows[0]
    });

  } catch (error) {
    console.error("Error Register:", error.message);
    res.status(500).json({ msg: 'Server Error saat Register' });
  }
};

// --- LOGIN (Tetap sama, tidak perlu diubah) ---
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const userResult = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    
    if (userResult.rows.length === 0) {
      return res.status(400).json({ msg: 'Email tidak ditemukan!' });
    }

    const user = userResult.rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    
    if (!isMatch) {
      return res.status(400).json({ msg: 'Password salah!' });
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: '2h' 
    });

    res.json({
      msg: 'Login Berhasil!',
      token,
      user // Ini sekarang akan mengirim data lengkap (termasuk berat, tinggi, dll) ke frontend
    });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({ msg: 'Server Error saat Login' });
  }
};