const mysql = require('mysql2');
require('dotenv').config();

var con = mysql.createConnection({
  host: process.env.HOST,
  user: process.env.USER,
  password: process.env.PASSWORD,
  database: process.env.DATABASE
});

con.connect(function (err) {
  if (err) throw err;
  console.log("✅ MySQL Database Connected");
});

module.exports = con;
