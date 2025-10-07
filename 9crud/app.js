const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // your MySQL username
  password: "mysql", // replace with your MySQL root password
  database: "onlinemart",   // ✅ the DB you created
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
    return;
  }
  console.log("✅ Connected to MySQL database");
});

// Serve form
app.get("/", (req, res) => {
  res.send(`
    <h2>Add User</h2>
    <form action="/add" method="POST">
      <input type="text" name="name" placeholder="Enter Name" required />
      <input type="email" name="email" placeholder="Enter Email" required />
      <button type="submit">Add</button>
    </form>
    <br>
    <a href="/users">Show Users</a>
  `);
});

// Insert user
app.post("/add", (req, res) => {
  const { name, email } = req.body;
  const sql = "INSERT INTO users (name, email) VALUES (?, ?)";
  db.query(sql, [name, email], (err, result) => {
    if (err) {
      console.error("❌ Error inserting:", err);
      return res.send("Error inserting user");
    }
    res.send("✅ User added successfully! <br><a href='/'>Go Back</a>");
  });
});

// Show all users
app.get("/users", (req, res) => {
  const sql = "SELECT * FROM users";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("❌ Error fetching:", err);
      return res.send("Error fetching users");
    }
    let html = "<h2>User List</h2><ul>";
    results.forEach((user) => {
      html += `<li>${user.id}. ${user.name} - ${user.email}</li>`;
    });
    html += "</ul><a href='/'>Go Back</a>";
    res.send(html);
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
