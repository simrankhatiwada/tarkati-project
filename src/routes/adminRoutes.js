const router = require("express").Router();

const { getPendingUser } = require("../controllers/adminController");
const { protect, allowRole } = require("../middleware/authMiddleware")


router.get("/pending-users", protect, allowRole("admin"), getPendingUser);

module.exports = router;
