const { DB_NAME, DB_USER, DB_PASS, DB_HOST, DB_PORT } = require("../config/env");



/*  Think of sequelize-cli as a new worker you hired to build shelves. He knows nothing
    about your store so he asks:
    
    1. "Where do you keep your things" -> .sequelizerc
        Config is here instruction are there
    2. "What's the key to the storeroom" -> config.js
        Database name, username, password, port.
    3. "Where are my instruction" -> migration folder 
        The shelf-bulding papers

        you type a command
                ↓
        sequelize-cli (worker)
            ↓ reads .sequelizerc   → finds the files
            ↓ reads config.js      → opens the database
            ↓ reads migrations     → builds the tables
 */


// cofig.js 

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