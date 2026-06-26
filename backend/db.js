const mysql = require('mysql2');

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'geetha',
  database: 'user_db',
  waitForConnections: true
});

db.getConnection((err, connection) => {
  console.log('Database connected');
  connection.release();
});

module.exports = db;