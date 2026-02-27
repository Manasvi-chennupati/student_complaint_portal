const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "manasvi@5518",
  database: "complaint_portal",
});

db.connect((err) => {
  if (err) console.log(err);
  else console.log("MySQL Connected");
});

module.exports = db;