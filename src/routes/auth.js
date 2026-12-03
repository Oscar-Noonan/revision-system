require('dotenv').config();

const bcrypt = require('bcryptjs');
const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const path = require('path');

const secret_key = process.env.SECRET_KEY;

const users = [];

module.exports = router;