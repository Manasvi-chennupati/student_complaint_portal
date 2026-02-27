const session = require("express-session");
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./config/db"); // ✅ DB connection

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

app.use(session({
  secret: "secret-key",
  resave: false,
  saveUninitialized: true
}));

// Routes
const studentRoutes = require("./routes/students");
const adminRoutes = require("./routes/admin");

app.use("/students", studentRoutes);
app.use("/admin", adminRoutes);

app.get("/", (req, res) => {
  res.send("🎉 Student Complaint Portal Server Running");
});


// ✅ STUDENT LOGIN
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM students WHERE email=? AND password=?";
  db.query(sql, [email, password], (err, result) => {
    if (err) return res.send(err);

    if (result.length > 0) {
      req.session.student = result[0]; // save session
      res.json({ success: true, student: result[0] });
    } else {
      res.json({ success: false, message: "Invalid credentials" });
    }
  });
});


// ✅ SUBMIT COMPLAINT (AUTO STUDENT ID)
app.post("/complaints", (req, res) => {
  if (!req.session.student) {
    return res.json({ message: "Please login first" });
  }

  const student_id = req.session.student.id;
  const { subject, description } = req.body;

  const sql =
    "INSERT INTO complaints (student_id, subject, description) VALUES (?, ?, ?)";
  db.query(sql, [student_id, subject, description], (err) => {
    if (err) return res.send(err);
    res.json({ message: "Complaint submitted successfully" });
  });
});


// ✅ GET ALL COMPLAINTS (ADMIN)
app.get("/all-complaints", (req, res) => {
  db.query("SELECT * FROM complaints", (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});


// ✅ UPDATE COMPLAINT STATUS
app.put("/update-status/:id", (req, res) => {
  const { status } = req.body;

  const sql = "UPDATE complaints SET status=? WHERE id=?";
  db.query(sql, [status, req.params.id], (err) => {
    if (err) return res.send(err);
    res.json({ message: "Status updated" });
  });
});


// START SERVER
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});