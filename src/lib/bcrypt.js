const bcrypt = require('bcrypt');


const hashPassword = async (password) => {  // this function is used to hash password  
    // hashPassword 
    const result = await bcrypt.hash(password, 10) // 10 = salt rounds (how much work bcrypt does)
    return result;
};

async function comparePassword(plainPassword, hashedPassword) {
    const result = await bcrypt.compare(plainPassword, hashedPassword);
    return result;
};

module.exports = {hashPassword, comparePassword}