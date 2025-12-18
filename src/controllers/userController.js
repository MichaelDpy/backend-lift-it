// File: src/controllers/userController.js
import db from '../config/db.js';

// 1. Ambil Data Profil (Update: Tambah target nutrisi)
export const getUserProfile = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT id, username, email, gender, age, weight, height, activity_level, goal, target_weight, 
              target_calories, target_protein, target_carbs, target_fat, created_at 
       FROM users WHERE id = $1`, 
      [req.user.id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ msg: 'User tidak ditemukan' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};

// 2. Update Data Profil (Bisa update fisik ATAU target nutrisi)
export const updateUserProfile = async (req, res) => {
  // Ambil semua kemungkinan data dari body
  const { 
    username, gender, age, weight, height, activity_level, goal, target_weight,
    target_calories, target_protein, target_carbs, target_fat 
  } = req.body;

  try {
    // Kita ambil data lama dulu biar gak null kalau cuma update sebagian
    const oldData = await db.query('SELECT * FROM users WHERE id = $1', [req.user.id]);
    const u = oldData.rows[0];

    // Query Update Smart (Pakai data baru kalau ada, kalau nggak pakai data lama)
    const result = await db.query(
      `UPDATE users 
       SET username=$1, gender=$2, age=$3, weight=$4, height=$5, activity_level=$6, 
           goal=$7, target_weight=$8, target_calories=$9, target_protein=$10, 
           target_carbs=$11, target_fat=$12
       WHERE id=$13 RETURNING *`,
      [
        username || u.username, 
        gender || u.gender, 
        age || u.age, 
        weight || u.weight, 
        height || u.height, 
        activity_level || u.activity_level, 
        goal || u.goal, 
        target_weight || u.target_weight,
        target_calories || u.target_calories, // Data Baru
        target_protein || u.target_protein,   // Data Baru
        target_carbs || u.target_carbs,       // Data Baru
        target_fat || u.target_fat,           // Data Baru
        req.user.id
      ]
    );

    res.json({
      msg: 'Data berhasil disimpan!',
      user: result.rows[0]
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};