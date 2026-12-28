const { hashPassword } = require("../lib/bcrypt");

const register = async (req, res) => {
    const { name, phone_number, password, role } = req.body || {};

    // to check if anything is missing
    if(!name || !phone_number || !password || !role) {
        return res.status(400).json({
            message: "All the fields are required"
        });
    }

    // 
    if(role !== "retailer" && role !== "wholesaler") {
        return res.status(400).json({
            message: "Invalid role"
        })
    }

    res.json({ name, phone_number, role });

};

  // send back name, phone_number and role (not the password)
module.exports = { register };