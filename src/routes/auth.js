require('dotenv').config();

const bcrypt = require('bcryptjs');
const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const path = require('path');

const secret_key = process.env.SECRET_KEY;
const pool = require('../config/db.js');

const users = [];

// the two get apis send the auth html to the user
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

router.post('/register', async (req, res) => {
    const { username, password } = req.body;

    // if the username is already used the user is denied account creation
    if (users.find(user => user.username === username)) {
        return res.status(400).json({ message: 'User already exists' });
    }

    // the users password is encrypted
    const hashedPassword = await bcrypt.hash(password, 10);

    users.push({ username, password: hashedPassword });
    res.sendFile(
        path.join(__dirname, '../../public/views/login.html'), { message: 'User registered successfully' }
    );
});

router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username);

    // if the the user does not exist or the password is incorrect access is denied
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(400).json({ message: 'Invalid username or password' });
    }

    // a jwt token is created using the users username and the secret key
    const token = jwt.sign
    (
        { username: user.username },
        secret_key,
        { expiresIn: '1h' }
    );

    // adds the cookie to the response
    res.cookie('token', token, { httpOnly: true });
    res.sendFile(
        path.join(__dirname, '../../public/views/dashboard.html'), { message: 'User logged in successfully' }
    );
});

module.exports = router;