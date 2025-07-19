const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema({
    vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle", required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    isActive: { type: Boolean, default: true },
    parkingLotId: { type: mongoose.Schema.Types.ObjectId, ref: "ParkingLot", required: true },
});

module.exports = mongoose.model("Subscription", subscriptionSchema);
