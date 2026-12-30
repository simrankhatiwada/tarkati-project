const router = require("express").Router();

const { getPendingUser, changeStatus } = require("../controllers/adminController");
const { protect, allowRole } = require("../middleware/authMiddleware")


router.get("/pending-users", protect, allowRole("admin"), getPendingUser);
router.patch("/users/:id/status", protect, allowRole("admin"), changeStatus);

module.exports = router;
