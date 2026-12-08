const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    // TLS (conexão criptografada): só liga quando DB_SSL=true (necessário no TiDB Cloud)
    ssl: process.env.DB_SSL === 'true' ? { minVersion: 'TLSv1.2' } : undefined,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool;

//path.join(__dirname, ...) faz o .env ser encontrado independentemente de onde
// se rodar o node, evitando que o dotenv procure o arquivo na pasta atual do 
// terminal.