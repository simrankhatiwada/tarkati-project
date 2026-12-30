const { findPendingUsers } = require("../models/userModel")



const getPendingUser = async (req, res) => {
    try {
        const users = await findPendingUsers(); // will get users with pending status
        res.json(users); // will give response with those users
    } catch (error) {
        console.log(error); 
        res.status(500).json({ message: "Server error"});
    } // 500 -> Server Error
};

module.exports = { getPendingUser };