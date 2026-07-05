const express = require("express");

const router = express.Router();

const { register , login , logout} = require("../controllers/auth.controller");
const protectRoute = require("../middleware/protectRoute");

// Register User
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", protectRoute, (req, res) => {

    res.status(200).json({
        success: true,
        user: req.user
    });

});

module.exports = router;