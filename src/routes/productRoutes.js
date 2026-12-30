const { addProduct } = require("../controllers/productController");
const { protect, allowRole, onlyApproved } = require("../middleware/authMiddleware");

const router = require("express").Router();


router.post("/", protect, allowRole("wholesaler"), onlyApproved, addProduct);

module.exports = router;