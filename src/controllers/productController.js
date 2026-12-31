const { Product } = require("../models/productModel")
const { User } = require("../models/userModel");

const addProduct = async (req, res) => {
    const { product_name, product_picture, description, price, unit, stock } = req.body || {};
    
    if(!product_name || !(Number(price) > 0) || !(Number(stock) >= 0) || 
    !["kg", "mutha", "sack"].includes(unit)) {
        return res.status(400).json({ message: "Check name, price, stock and unit"});
    }

    try {
        const product = await Product.create({
            wholesaler_id: req.user.id, // from the token,  not typed
            product_name, product_picture, description, price, unit, stock,
        });
        res.status(201).json(product);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error"});
    }
};


const getProducts = async (req, res) => {
    try {
        const products = await Product.findAll({
            include: {
                model: User,
                as: "wholesaler",
                attributes: ["id", "name", "store_name", "picture_of_person"],  // not the password, never the password
            },
        });
        res.json(products);
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Server error"});
    }
}

module.exports = { addProduct, getProducts };