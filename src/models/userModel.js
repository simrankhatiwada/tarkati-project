const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const User = sequelize.define("User", {
    name: { 
        type: DataTypes.STRING, 
        allowNull: false 
    },
    store_name: DataTypes.STRING,
    picture_of_person: DataTypes.TEXT,
    phone_number: { 
        type: DataTypes.STRING, 
        allowNull: false, 
        unique: true 
    },
    address: DataTypes.STRING,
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
    const user = await User.create({  // it created a new user in the database with the 
    // provided data and returns the created user object. The create method is an asynchronous operation, 
    // so we use await to wait for it to complete before proceeding.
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


const findUserByPhone = async (phone_number) => {
    return await User.findOne({ where: { phone_number }});
};

const findPendingUsers = async () => {
    return await User.findAll({  // findAll finds many users
        where: { status: "pending" },  
        attributes: ["id", "name", "phone_number", "role", "status"], // it picks the collumns so password is never send
    }); //  this function will find and return all the users which have status pending
};


const updateUsersStatus = async (id, status) => {
    const [count] = await User.update(
        { status },  // new value
        { where: { id, status: "pending"}}  // only this waiting user
    );
    return count;  // how many rows are updated, if 0 then no user is updated
};


const findUserById = async (id) => {
    return await User.findByPk(id);  // find by primary key, which is id
};

module.exports = { User,
    createUser,
    findUserByPhone, 
    findPendingUsers, 
    updateUsersStatus,
    findUserById
};