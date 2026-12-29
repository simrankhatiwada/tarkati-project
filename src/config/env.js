const dotenv = require("dotenv")
dotenv.config();

const DB_NAME = process.env.DB_NAME
const DB_USER = process.env.DB_USER
const DB_PASS = process.env.DB_PASS
const DB_PORT = process.env.DB_PORT
const DB_HOST = process.env.DB_HOST
const PORT = process.env.PORT
const JWT_SECRET = process.env.JWT_SECRET


module.exports = {
    DB_HOST,
    DB_NAME,
    DB_PASS,
    DB_PORT,
    DB_USER,
    PORT,
    JWT_SECRET
}