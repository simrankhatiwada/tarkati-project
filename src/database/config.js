const { DB_NAME, DB_USER, DB_PASS, DB_HOST, DB_PORT } = require("../config/env");

require("dotenv").config();

module.exports = {
    development: {
        database: DB_NAME,
        username: DB_USER,
        password: DB_PASS,
        host: DB_HOST,
        port: DB_PORT,
        dialect: "postgres",
    },
};