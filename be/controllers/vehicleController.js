const Vehicle = require("../models/Vehicle");
const ParkingLot = require("../models/ParkingLot");
const mongoose = require("mongoose");

// Employee check-in: just decrement availableSlots and availableTickets
exports.checkIn = async (req, res) => {
    try {
        const { licensePlate, type } = req.body;
        if (!licensePlate) return res.status(400).json({ message: "Missing license plate" });
        if (!type || !["car", "motorbike"].includes(type))
            return res.status(400).json({ message: "Missing or invalid vehicle type" });
        // Find the lot managed by this employee
        const lot = await ParkingLot.findOne({ managerId: req.user.id });
        if (!lot) return res.status(403).json({ message: "You are not assigned to any parking lot" });
        const parkingLotId = lot._id;
        // Count vehicles currently in lot (not checked out)
        const inLotCount = await Vehicle.countDocuments({ parkingLotId, checkOutTime: null });
        if (inLotCount >= lot.totalSlots || inLotCount >= lot.totalTickets) {
            return res.status(400).json({ message: "No available slots or tickets in this lot" });
        }
        // Không cho phép check-in nếu xe này chưa check-out
        const existing = await Vehicle.findOne({ licensePlate, parkingLotId, checkOutTime: null });
        if (existing) {
            return res.status(400).json({ message: "This vehicle is already checked in and has not checked out yet." });
        }
        // Create vehicle
        const vehicle = await Vehicle.create({
            licensePlate,
            type,
            checkInTime: new Date(),
            parkingLotId,
        });
        res.status(201).json({ vehicle });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Employee check-out: just increment availableSlots and availableTickets
exports.checkOut = async (req, res) => {
    try {
        const { licensePlate } = req.body;
        if (!licensePlate) return res.status(400).json({ message: "Missing license plate" });
        // Find the lot managed by this employee
        const lot = await ParkingLot.findOne({ managerId: req.user.id });
        if (!lot) return res.status(403).json({ message: "You are not assigned to any parking lot" });
        const parkingLotId = lot._id;
        // Find vehicle in lot
        const vehicle = await Vehicle.findOne({ licensePlate, parkingLotId, checkOutTime: null });
        if (!vehicle) return res.status(404).json({ message: "Vehicle not found or already checked out" });
        // Update vehicle
        vehicle.checkOutTime = new Date();
        // Calculate fee
        const durationMs = vehicle.checkOutTime - vehicle.checkInTime;
        const hours = Math.ceil(durationMs / (1000 * 60 * 60));
        let rate = 0;
        if (vehicle.type === "motorbike") rate = 3000;
        else if (vehicle.type === "car") rate = 10000;
        vehicle.fee = hours * rate;
        await vehicle.save();
        res.json({ vehicle, fee: vehicle.fee });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// List vehicles, filter by parkingLotId and inLot (checked-in only)
exports.listVehicles = async (req, res) => {
    try {
        const { parkingLotId, inLot } = req.query;
        const filter = {};
        if (parkingLotId) filter.parkingLotId = parkingLotId;
        if (inLot === "true") filter.checkOutTime = null;
        const vehicles = await Vehicle.find(filter);
        res.json(vehicles);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
