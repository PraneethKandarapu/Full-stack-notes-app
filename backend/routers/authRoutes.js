const express = require("express");
const router = express.Router();
const authenticateToken = require("../middlewares/authenticateToken");
const { signUp, login } = require("../controllers/authController");

router.post("/signup", signUp);
router.post("/login", login);
router.get("/profile", authenticateToken, (req, res) => {
  return res.status(200).json({
    message: "welcome to your profile",
    user: req.user,
  });
});

module.exports = router;
