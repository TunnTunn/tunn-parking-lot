const express = require("express");
const router = express.Router();
const { auth, requireRole } = require("../middleware/auth");
const authController = require("../controllers/authController");

// GET /api/users
router.get("/", auth, requireRole("admin"), authController.listUsers);

module.exports = router;
