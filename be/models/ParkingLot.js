const mongoose = require("mongoose");

const parkingLotSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    managerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    totalSlots: { type: Number, required: true, default: 0 },
    totalTickets: { type: Number, required: true, default: 0 },
    priceMotorbike: { type: Number, required: true, default: 3000 },
    priceCar: { type: Number, required: true, default: 10000 },
    monthlyFeeMotorbike: { type: Number, required: true, default: 300000 },
    monthlyFeeCar: { type: Number, required: true, default: 1000000 },
});

module.exports = mongoose.model("ParkingLot", parkingLotSchema);
