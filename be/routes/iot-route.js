const express = require("express");
const router = express.Router();
const iotController = require("../controllers/iotController");
const multer = require("multer");
const upload = multer({ dest: "uploads/" });

// POST /api/iot/license-plate-scan
router.post("/license-plate-scan", iotController.receiveLicensePlateScan);

// POST /api/iot/scan-plate (image upload)
router.post("/scan-plate", upload.single("image"), iotController.scanLicensePlate);

module.exports = router;
