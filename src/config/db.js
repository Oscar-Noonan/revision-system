const { Pool } = require('pg');

// creates authenticated database connection
const pool = new Pool({
    user: "revision_system",
    host: "localhost",
    database: "revision_system",
    password: process.env.DB_PASSWORD,
    port: 5432
});

module.exports = pool;
