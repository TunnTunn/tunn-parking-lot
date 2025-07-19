const mongoose = require("mongoose");

const lostTicketReportSchema = new mongoose.Schema({
    licensePlate: { type: String, required: true },
    reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // employee
    parkingLotId: { type: mongoose.Schema.Types.ObjectId, ref: "ParkingLot", required: true },
    reportTime: { type: Date, default: Date.now },
    resolved: { type: Boolean, default: false },
    resolvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // admin
    resolveTime: { type: Date },
});

module.exports = mongoose.model("LostTicketReport", lostTicketReportSchema);
