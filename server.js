// server.js
const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = new sqlite3.Database("users.db");

// Create table if not exists
db.run(`CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT,
  password TEXT,
  email TEXT,
  createdAt TEXT,
  loggedIn BOOLEAN
)`);

// ---------- API Endpoints ----------

// Sign up
app.post("/signup", (req, res) => {
  const { username, email, password } = req.body;
  const createdAt = new Date().toISOString();
  db.run(
    `INSERT INTO users (username, password, email, createdAt, loggedIn) VALUES (?,?,?,?,false)`,
    [username, password, email, createdAt],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, username, email, createdAt });
    }
  );
});

// Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  db.get(
    `SELECT * FROM users WHERE username=? AND password=?`,
    [username, password],
    (err, row) => {
      if (err) return res.status(500).json({ error: err.message });
      if (!row) return res.status(401).json({ error: "Invalid credentials" });

      db.run(`UPDATE users SET loggedIn=true WHERE id=?`, [row.id]);
      res.json(row);
    }
  );
});

// Logout
app.post("/logout", (req, res) => {
  const { id } = req.body;
  db.run(`UPDATE users SET loggedIn=false WHERE id=?`, [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Logged out" });
  });
});

// Get logged-in user
app.get("/profile", (req, res) => {
  db.get(`SELECT * FROM users WHERE loggedIn=true`, [], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(401).json({ error: "Not logged in" });
    res.json(row);
  });
});

app.listen(3000, () => console.log("🚀 Server running at http://localhost:3000"));
