const express = require('express');
const fs = require('fs');
const path = require('path');

console.log('Loaded routes file:', __filename); // helps confirm you're editing the right file

const router = express.Router();
const userFile = path.resolve(__dirname, '../user.json');

function readUser() {
  const raw = fs.readFileSync(userFile, 'utf8');
  return JSON.parse(raw);
}

// GET /api/v1/user/profile
router.get('/profile', (req, res) => {
  try {
    const user = readUser();
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// POST /api/v1/user/login
router.post('/login', (req, res) => {
  try {
    const { username, password } = req.body || {};
    const user = readUser();

    if (username !== user.username) {
      return res.json({ status: false, message: 'User Name is invalid' });
    }
    if (password !== user.password) {
      return res.json({ status: false, message: 'Password is invalid' });
    }
    return res.json({ status: true, message: 'User Is valid' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// GET /api/v1/user/logout/:username
router.get('/logout/:username', (req, res) => {
  const { username } = req.params;
  // Use normal quotes to avoid any “smart quote/backtick” issues
  res.send('<b>' + username + ' successfully logged out.</b>');
});

module.exports = router;