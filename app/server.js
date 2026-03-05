const express = require("express");
const mysql = require("mysql2");

const app = express();

const db = mysql.createConnection({
  host: "db",
  user: "root",
  password: "root",
  database: "testdb"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed, but server continues");
  } else {
    console.log("Connected to MySQL");
  }
});

app.get("/", (req, res) => {
  res.send("Docker Reverse Proxy Setup (Nginx + Node.js + MySQL");
});

app.listen(3000, () => {
  console.log("Server running");
});
