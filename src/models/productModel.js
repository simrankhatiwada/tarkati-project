const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");
const { User } = require("./userModel");


const Product = sequelize.define("Product", {
    wholesaler_id: { 
        type: DataTypes.INTEGER, 
        allowNull: false 
    },
    product_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    product_picture: DataTypes.TEXT,
    description: DataTypes.TEXT,
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    unit: {
        type: DataTypes.STRING,
        allowNull: false
    },
    stock: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    }
},
    {
        tableName: "products",
        underscored: true,
        paranoid: true
    });

Product.belongsTo(User, { as: "wholesaler", foreignKey: "wholesaler_id"});

module.exports =  { Product };