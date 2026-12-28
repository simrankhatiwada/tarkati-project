const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const User = sequelize.define("User", {
    name: { 
        type: DataTypes.STRING, 
        allowNull: false 
    },
    phone_number: { 
        type: DataTypes.STRING, 
        allowNull: false, 
        unique: true 
    },
    password: DataTypes.STRING,
    role: { 
        type: DataTypes.STRING, 
        allowNull: false 
    },
    status: { 
        type: DataTypes.STRING, 
        defaultValue: "pending" 
    },
}, {
  tableName: "users",  // use your existing table
  underscored: true,   // created_at, updated_at
  paranoid: true,      // uses deleted_at
});

const createUser = async (name, phone_number, password, role) => {
    const user = await User.create({ 
        name, phone_number, password, role 
    });
    return { 
        id: user.id, 
        name, 
        phone_number, 
        role, 
        status: user.status 
    };
};

module.exports = { User, createUser };