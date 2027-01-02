const { placeOrder } = require("../controllers/orderController");
const { allowRole, onlyApproved, protect } = require("../middleware/authMiddleware");

const router = require("express").Router();


router.post("/", protect, allowRole("retailer"), onlyApproved, placeOrder);

module.exports = router;