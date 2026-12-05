import "dotenv/config";

// Since I had to change the type in package.json to "module" to use
// imports, I had to use this workaround to import mysql2/promise
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

async function query(sql, params = []) {
    const [results] = await pool.execute(sql, params);
    return results;
}

export { query };
