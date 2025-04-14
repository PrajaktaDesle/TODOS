const mysql = require("mysql2/promise");

// Create a connection pool (without promise API)
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "7699",
  database: "student",
  connectionLimit: 10,
});

module.exports = pool;
