const { findPendingUsers, updateUsersStatus } = require("../models/userModel")



const getPendingUser = async (req, res) => {
    try {
        const users = await findPendingUsers(); // will get users with pending status
        res.json(users); // will give response with those users
    } catch (error) {
        console.log(error); 
        res.status(500).json({ message: "Server error"});
    } // 500 -> Server Error
};


const changeStatus = async (req, res) => {
    const id = Number(req.params.id); // will get the id from the params and convert it to number
    const { status } = req.body || {};

    if(!Number.isInteger(id) || (status !== "approved" && status !== "rejected")) {
        return res.status(400).json({message: "Invalid id or status"});
    }

    try {
        const count = await updateUsersStatus(id, status);
        if(count == 0){
            return res.status(404).json({ message: "No pending user with this id"});
        } 
        res.json({ message: `User ${status}`});
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error"});
    }
};

module.exports = { getPendingUser, changeStatus };