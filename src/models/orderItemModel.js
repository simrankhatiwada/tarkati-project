const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");


const OrderItem = sequelize.define("OrderItem", {
    order_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    product_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    quantity: {
        type:DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
}, { tableName: "order_items", underscored: true, timestamps: false });


module.exports = { OrderItem };