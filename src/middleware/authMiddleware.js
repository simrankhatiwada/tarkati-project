const jwt = require("jsonwebtoken")
const { JWT_SECRET } = require("../config/env");

const protect = (req, res, next) => {
    const header = req.headers.authorization;   // "Bearer eyJhb..."

    if(!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Please log in"
        });
    }

    const token = header.split(" ")[1];  // only the token not the first part of it

    try {
        req.user = jwt.verify(token, JWT_SECRET);
        next();
    } catch (error) {
        res.status(401).json({
            message: "Invalid or explained token "
        });
    }

};



module.exports = { protect };