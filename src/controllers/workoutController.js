// File: src/controllers/workoutController.js
import db from '../config/db.js';

// Simpan Latihan Baru
export const addWorkout = async (req, res) => {
  const { program_name, duration, calories } = req.body;
  const user_id = req.user.id; // Diambil dari token

  try {
    const newWorkout = await db.query(
      `INSERT INTO workouts (user_id, program_name, duration, calories) 
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [user_id, program_name, duration, calories]
    );

    res.json(newWorkout.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Ambil Riwayat Latihan User
export const getWorkouts = async (req, res) => {
  const user_id = req.user.id;

  try {
    const workouts = await db.query(
      `SELECT * FROM workouts WHERE user_id = $1 ORDER BY date DESC`,
      [user_id]
    );
    res.json(workouts.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};