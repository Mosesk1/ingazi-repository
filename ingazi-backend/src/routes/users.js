const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// Get all users joined with their  roles
router.get('/', async (req, res) => {
  try {
    // 'SELECT id, username, email FROM users ORDER BY id ASC;
    const sql = `
      SELECT 
        users.id, 
        users.username, 
        users.email,
        STRING_AGG(DISTINCT roles.name, ', ') AS roles
      FROM users
      LEFT JOIN user_roles ON users.id = user_roles.user_id
      LEFT JOIN roles ON user_roles.role_id = roles.id
      GROUP BY users.id
      ORDER BY users.id ASC;
    `;

    const result = await pool.query(sql);
    res.json(result.rows);
    
  } catch (err) {
    console.error("Backend API Error:", err);
    res.status(500).json({ error: "Failed to fetch users from database" });
  }
});

module.exports = router;
