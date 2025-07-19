const express = require("express");
const router = express.Router();
const lostTicketController = require("../controllers/lostTicketController");
const { auth, requireRole } = require("../middleware/auth");

router.post("/report", auth, requireRole("employee"), lostTicketController.reportLostTicket);
router.get("/", auth, requireRole("admin"), lostTicketController.getAllReports);
router.post("/resolve/:id", auth, requireRole("admin"), lostTicketController.resolveReport);

module.exports = router;
