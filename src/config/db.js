// File: src/config/db.js
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

// 👇 INI BAGIAN PENTING ANTI-CRASH
pool.on('error', (err) => {
  console.error('⚠️ Koneksi Idle Putus (Server Tetap Aman)');
  // Jangan lakukan apa-apa, biarkan reconnect sendiri
});

pool.connect((err, client, release) => {
  if (err) {
    return console.error('❌ Gagal konek:', err.message);
  }
  console.log('✅ Berhasil terhubung ke Database Neon!');
  release(); // 👇 JANGAN LUPA INI (Supaya koneksi tidak menggantung)
});

export default pool;