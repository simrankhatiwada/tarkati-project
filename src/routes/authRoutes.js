const router = require("express").Router();
const { register, login, UpdateProfile } = require("../controllers/authController");
const { protect, allowRole, onlyApproved } = require("../middleware/authMiddleware");


router.post("/register", register);
router.post("/login", login)


router.get("/me", protect, (req, res) => {
res.json(req.user);
});


router.get("/wholesaler-test", protect, allowRole("wholesaler"), onlyApproved, (req, res) => {
    res.json({message: "Welcome, wholesaler"});
});

router.patch("/me", protect, UpdateProfile);

module.exports = router;