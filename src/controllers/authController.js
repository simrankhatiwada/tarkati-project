const { hashPassword } = require("../lib/bcrypt");
const { createUser } = require("../models/userModel");

const register = async (req, res) => {
    const { name, phone_number, password, role } = req.body || {};

    if (!name || !phone_number || !password || !role) {  // Check if any of the required fields are missing in the request body. If any field is missing, respond with a 400 status code and an error message indicating that all fields are required.
        return res.status(400).json({ message: "All the fields are required" });
    }

    if (role !== "retailer" && role !== "wholesaler") {  // Check if the provided role is either "retailer" or "wholesaler". If the role is invalid, respond with a 400 status code and an error message indicating that the role is invalid.
        return res.status(400).json({ message: "Invalid role" });
    }

    try {
        const hashed = await hashPassword(password); // Hash the provided password using the hashPassword function from the bcrypt library. This ensures that the password is securely stored in the database.
        const user = await createUser(name, phone_number, hashed, role); // Create a new user in the database using the createUser function from the userModel. The function takes the name, phone number, hashed password, and role as parameters and returns the created user object.
        res.status(201).json(user);
    } catch (error) {
        if (error.name === "SequelizeUniqueConstraintError") {  // Check if the error is a SequelizeUniqueConstraintError, which indicates that the phone number is already registered in the database. If this error occurs, respond with a 409 status code and an error message indicating that the phone number is already registered.
        return res.status(409).json({ message: "Phone number already registered" });   
        // 409 -> Conflict: The request could not be completed due to a conflict with the current state of the resource.
        }
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
    };

module.exports = { register };