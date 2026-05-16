const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Anastasia_2013",
  database: "students",
});

db.connect((err) => {
if (err) {
  console.log("DB connection error:", err.message)
} else {
    console.log("Connected to MySQL!");
  }
});

module.exports = db;