// File: src/middleware/authMiddleware.js
import jwt from 'jsonwebtoken';

const verifyToken = (req, res, next) => {
  const token = req.header('Authorization');

  if (!token) return res.status(401).json({ msg: 'Akses ditolak, tidak ada token' });

  try {
    // Token biasanya dikirim format "Bearer <token>", kita ambil <token> nya aja
    const actualToken = token.split(" ")[1]; 
    const verified = jwt.verify(actualToken, process.env.JWT_SECRET);
    req.user = verified; // Simpan data user (id) ke request
    next();
  } catch (err) {
    res.status(400).json({ msg: 'Token tidak valid' });
  }
};

export default verifyToken;