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

module.exports = router;