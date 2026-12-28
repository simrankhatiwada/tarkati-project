const { Sequelize } = require("sequelize");
const { DB_HOST, DB_USER, DB_NAME, DB_PORT, DB_PASS } = require("./env");

const sequelize = new Sequelize(
    DB_NAME,   // same name as in your .env
    DB_USER,
    DB_PASS,
    {
    host: DB_HOST,
    port: DB_PORT, 
    dialect: "postgres" 
}
);

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log("Database connected!");
    } catch (error) {
    console.log("Database Connection Failed:", error);
    process.exit(1);
    }
};

module.exports = { sequelize, connectDB };