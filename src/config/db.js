const { Pool } = require("pg");
const { DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASS } = require("./env");
require("dotenv").config();

const pool = new Pool({  // Create a new PostgresSQL coneection pool
    host: DB_HOST,
    port: DB_PORT,
    database: DB_NAME,
    user: DB_USER,
    password: DB_PASS,
})

const connectDB = async () => {
    try {
        const client = await pool.connect(); // pool.connect() return a client from the pool, which can be used to execute queries

        console.log("PostgreSQL Connected Sucessfully!");

        client.release(); // release the client back to the pool after use

    } catch (error) {
        console.log("Database Connection Failed:", error.message);
        process.exit(1);
    }
};

module.exports = { pool, connectDB }; 