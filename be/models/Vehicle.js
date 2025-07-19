const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({
    licensePlate: { type: String, required: true },
    type: { type: String, enum: ["car", "motorbike"], required: true },
    checkInTime: Date,
    checkOutTime: Date,
    parkingLotId: { type: mongoose.Schema.Types.ObjectId, ref: "ParkingLot", required: true },
    fee: { type: Number }, // parking fee, calculated at check-out
});

module.exports = mongoose.model("Vehicle", vehicleSchema);
