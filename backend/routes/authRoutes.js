
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getCurrentUser,
  updateProfile
} = require("../controllers/authController");

const authenticateUser = require("../middleware/authMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", authenticateUser, getCurrentUser);

// Update logged-in user's profile
router.put("/profile", authenticateUser, updateProfile);

module.exports = router;
