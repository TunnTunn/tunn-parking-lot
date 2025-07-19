const express = require("express");
const router = express.Router();
const parkingLotController = require("../controllers/parkingLotController");
const { auth, requireRole } = require("../middleware/auth");

router.post("/", auth, requireRole("admin"), parkingLotController.createParkingLot);
router.get("/", auth, requireRole("admin"), parkingLotController.getAllParkingLots);
router.put("/:id", auth, requireRole("admin"), parkingLotController.updateParkingLot);
router.delete("/:id", auth, requireRole("admin"), parkingLotController.deleteParkingLot);
router.get("/my-lot", auth, requireRole("employee"), parkingLotController.getMyParkingLot);
router.get("/employees", auth, requireRole("admin"), parkingLotController.getAllEmployees);

module.exports = router;
