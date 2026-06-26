const express = require('express');
const cors = require('cors');
const db = require('./db');
const bcrypt = require('bcrypt');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Server is running...');
});


// ✅ REGISTER
app.post('/register', async (req, res) => {
  const { name, email, mobile, password } = req.body;

  const checkSql = 'SELECT * FROM users WHERE email = ?';

  db.query(checkSql, [email], async (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }

    // ❌ If user exists → send 400
    if (result.length > 0) {
      return res.status(400).json({
        message: 'User already exists with this email id'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const insertSql = 'INSERT INTO users (name, email, mobile, password) VALUES (?, ?, ?, ?)';

    db.query(insertSql, [name, email, mobile, hashedPassword], (err) => {
      if (err) {
        return res.status(500).json({ message: 'Error registering user' });
      }

      // ✅ Success → send 200
      res.status(200).json({
        message: 'User registered successfully'
      });
    });
  });
});


app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const sql = 'SELECT * FROM users WHERE email = ?';

  db.query(sql, [email], async (err, result) => {

    // ❌ USER NOT FOUND
    if (err || result.length === 0) {
      return res.status(404).json({ message: 'Account not existed, please register' });
    }

    const user = result[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (isMatch) {
      return res.status(200).json({ message: 'Login successful', user });
    } else {
      return res.status(401).json({ message: 'Invalid password' });
    }
  });
});
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});