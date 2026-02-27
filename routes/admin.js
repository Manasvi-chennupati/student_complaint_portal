const express = require("express");
const router = express.Router();
const db = require("../config/db");

// View all complaints
router.get("/complaints", (req, res) => {
  db.query("SELECT * FROM complaints", (err, results) => {
    if (err) return res.send(err);
    res.json(results);
  });
});

// 🔐 Admin Login
router.post("/login", (req, res) => {
    const { username, password } = req.body;
  
    db.query(
      "SELECT * FROM admins WHERE username=? AND password=?",
      [username, password],
      (err, result) => {
        if (err) return res.send(err);
  
        if (result.length > 0) {
          req.session.admin = result[0]; // save admin session
          res.json({ success: true });
        } else {
          res.json({ success: false });
        }
      }
    );
  });
  
  // 🔐 Check Admin Session
  router.get("/check", (req, res) => {
    if (req.session.admin) {
      res.json({ loggedIn: true });
    } else {
      res.json({ loggedIn: false });
    }
  });
module.exports = router;