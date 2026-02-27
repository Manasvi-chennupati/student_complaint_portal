const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Register student
router.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  const sql = "INSERT INTO students (name, email, password) VALUES (?, ?, ?)";
  db.query(sql, [name, email, password], (err, result) => {
    if (err) return res.send(err);
    res.send("✅ Student Registered");
  });
});

module.exports = router;