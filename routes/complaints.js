router.post("/", (req, res) => {
    if (!req.session.student) {
      return res.json({ message: "Please login first" });
    }
  
    const { subject, description } = req.body;
    const studentId = req.session.student.id;
  
    db.query(
      "INSERT INTO complaints (student_id, subject, description) VALUES (?, ?, ?)",
      [studentId, subject, description],
      (err) => {
        if (err) return res.send(err);
        res.json({ message: "Complaint submitted successfully" });
      }
    );
  });