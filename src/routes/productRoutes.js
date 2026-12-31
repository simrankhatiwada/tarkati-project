const { addProduct, getProducts } = require("../controllers/productController");
const { protect, allowRole, onlyApproved } = require("../middleware/authMiddleware");

const router = require("express").Router();


router.post("/", protect, allowRole("wholesaler"), onlyApproved, addProduct);
router.get("/", protect, getProducts);

module.exports = router;