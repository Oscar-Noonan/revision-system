require('dotenv').config();

const bcrypt = require('bcryptjs');
const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const path = require('path');

const secret_key = process.env.SECRET_KEY;

const users = [];

router.get('/register', (req, res) => {
    res.sendFile(
        path.join(__dirname, '../../public/views/register.html')
    );
});

router.get('/login', (req, res) => {
    res.sendFile(
        path.join(__dirname, '../../public/views/login.html')
    );
});

// Register Route
router.post('/register', async (req, res) => {
    const { username, password } = req.body;

    if (users.find(user => user.username === username)) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    users.push({ username, password: hashedPassword });
    res.sendFile(
        path.join(__dirname, '../../public/views/register.html'), { message: 'User registered successfully' }
    );
});

// Login Route
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username);

    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(400).json({ message: 'Invalid username or password' });
    }

    const token = jwt.sign
    (
        { username: user.username },
        secret_key,
        { expiresIn: '1h' }
    );

    res.cookie('token', token, { httpOnly: true });
    res.redirect('/api/auth/dashboard');
});

module.exports = router;