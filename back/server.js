const express = require("express");
const cors = require("cors");
const db = require("./db");
const registerRoute = require("./components/register");
const loginRoute = require("./components/login");

const app = express();

app.use(cors());
app.use(express.json());
app.use(registerRoute);
app.use(loginRoute);

app.get("/students", (req, res) => {
  const sql = "SELECT * FROM students";
  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Database Error" });
    }
    res.json(result);
  });
});

app.listen(3000, () => {
  console.log("server started on Port 3000");
});