const { hashPassword, comparePassword } = require("../lib/bcrypt");
const { signToken } = require("../lib/jwt");
const { createUser, findUserByPhone, findUserById } = require("../models/userModel");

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


const login = async (req, res) => {
    const { phone_number, password } = req.body || {} // take 

    if(!phone_number || !password) { // check if phone-number and password is there or not
        return res.status(400).json({
            message: "All the fields are required"
        });
    }

    try {
        const user = await findUserByPhone(String(phone_number));  // find, String(phone_number) will change forcefully the other datatype in string 

        if(!user) {
            return res.status(401).json({
                message: "Invalid phone_number or password"
            });
        }

        const isMatch = await comparePassword(password, user.password); // compare if the password is match or not
        if(!isMatch) {
            return res.status(401).json({
                message: "Invalid phone number or password"
            });  // for safity reason we give same message even if phone number is not or compare password give false 
        }

        const token  = signToken({
            id: user.id,
            role: user.role,
        })

        res.json({
            token,
            id: user.id,
            name: user.name,
            role: user.role
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({  // 500 -> Internal server error
            message: "Server error "
        })
    }
};


const UpdateProfile = async (req, res) => {
    const { store_name, address } = req.body || {};
    
    if(!store_name && !address) {
        return res.status(400).json({ message: "Nothing to update" });
    }

    try {
        const user = await findUserById(req.user.id);
        if(!user) {
            return res.status(404).json({ message: "User not found"});
        }

        await user.update({ store_name, address });
        res.json({ id: user.id,
            store_name: user.store_name,
            address: user.address
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};

// module.exports = { register, login, UpdateProfile };