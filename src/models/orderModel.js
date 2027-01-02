const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");


const Order = sequelize.define("Order", {
    retailer_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    wholesaler_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: "pending"
    },
    total_money: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    payment_method: {
        type: DataTypes.STRING,
        allowNull: false
    },
    payment_status: {
        type: DataTypes.STRING,
        defaultValue: "unpaid"
    },
    delivery_address: {
        type: DataTypes.STRING,
        allowNull: false
    },
},
{ tableName: "orders", underscored: true});


module.exports = { Order };