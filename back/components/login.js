const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../db");

const router = express.Router();

router.post("/login", async (req, res) => {
  const { Email, password } = req.body;

  const sql = "SELECT * FROM students WHERE Email = ?";

  db.query(sql, [Email], async (err, result) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "მომხმარებელი ვერ მოიძებნა" });
    }

    const user = result[0];

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(401).json({ message: "პაროლი არასწორია" });
    }

    res.status(200).json({
      message: "წარმატებით შეხვედი!",
      Email: user.Email
    });
  });
});

module.exports = router;