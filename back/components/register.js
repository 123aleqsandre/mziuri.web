const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../db");

const router = express.Router();

router.post("/register", async (req, res) => {
  const {
    FirstName,
    LastName,
    phone_number,
    Email,
    "class": classNumber,
    region,
    nickname,
    password,
  } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = `
    INSERT INTO students
    (FirstName, LastName, phone_number, Email, class, region, nickname, password)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

db.query(
    sql,
    [
      FirstName,
      LastName,
      phone_number,
      Email,
      classNumber,
      region,
      nickname,
      hashedPassword,
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }
      res.status(201).json({ message: "User Registered Successfully" });
    },
  );
});

module.exports = router;