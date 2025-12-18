// File: src/models/UserModel.js
import db from '../config/db.js';

const createUserTable = async () => {
  // Query untuk menghapus tabel lama & buat baru (RESET)
  const query = `
    DROP TABLE IF EXISTS users;
    
    CREATE TABLE users (
      id SERIAL PRIMARY KEY,
      username VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      gender VARCHAR(20),
      age INTEGER,
      weight DECIMAL(5,2),
      height DECIMAL(5,2),
      activity_level VARCHAR(50),
      goal VARCHAR(50),
      target_weight DECIMAL(5,2),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  try {
    await db.query(query);
    console.log("✅ Tabel 'users' berhasil di-update dengan kolom lengkap!");
  } catch (error) {
    console.error("❌ Gagal update tabel users:", error.message);
  }
};

export default createUserTable;