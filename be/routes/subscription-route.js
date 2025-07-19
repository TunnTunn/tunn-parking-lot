const express = require("express");
const router = express.Router();
const subscriptionController = require("../controllers/subscriptionController");
const { auth, requireRole } = require("../middleware/auth");

router.post("/", auth, requireRole("admin"), subscriptionController.createSubscription);
router.get("/", auth, subscriptionController.getAllSubscriptions); // role checked in controller if needed
router.post("/cancel/:id", auth, requireRole("admin"), subscriptionController.cancelSubscription);

module.exports = router;
