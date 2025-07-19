const express = require("express");
const router = express.Router();
const { auth, requireRole } = require("../middleware/auth");
const authController = require("../controllers/authController");

router.post("/register", authController.register);
router.post("/login", authController.login);
router.get("/users", auth, requireRole("admin"), authController.listUsers);

module.exports = router;
