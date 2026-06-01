const { Pool } = require('pg');
require('dotenv').config();

// Configuración del Pool usando las variables de entorno
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

// Mensaje para confirmar que el pool se configuró correctamente
pool.on('connect', () => {
    console.log('Pool de conexión establecido con PostgreSQL.');
});

module.exports = pool;