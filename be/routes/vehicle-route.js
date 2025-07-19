const express = require("express");
const router = express.Router();
const vehicleController = require("../controllers/vehicleController");
const { auth, requireRole, allowAdminOrEmployee } = require("../middleware/auth");

router.get("/", auth, allowAdminOrEmployee, vehicleController.listVehicles);
router.post("/checkin", auth, requireRole("employee"), vehicleController.checkIn);
router.post("/checkout", auth, requireRole("employee"), vehicleController.checkOut);

module.exports = router;
