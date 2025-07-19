const ParkingLot = require("../models/ParkingLot");
const User = require("../models/User");

// For admin
exports.createParkingLot = async (req, res) => {
    try {
        const {
            name,
            managerId,
            totalSlots,
            totalTickets,
            priceMotorbike,
            priceCar,
            monthlyFeeMotorbike,
            monthlyFeeCar,
        } = req.body;
        if (!name || !managerId) return res.status(400).json({ message: "Missing fields" });
        const manager = await User.findById(managerId);
        if (!manager || manager.role !== "employee")
            return res.status(400).json({ message: "Manager must be an employee" });
        const lot = await ParkingLot.create({
            name,
            managerId,
            totalSlots,
            totalTickets,
            priceMotorbike,
            priceCar,
            monthlyFeeMotorbike,
            monthlyFeeCar,
        });
        res.status(201).json(lot);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// For admin
exports.getAllParkingLots = async (req, res) => {
    try {
        const lots = await ParkingLot.find().populate("managerId", "username role");
        res.json(lots);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// For admin
exports.updateParkingLot = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            name,
            managerId,
            totalSlots,
            totalTickets,
            priceMotorbike,
            priceCar,
            monthlyFeeMotorbike,
            monthlyFeeCar,
        } = req.body;
        const update = {};
        if (name) update.name = name;
        if (managerId) {
            const manager = await User.findById(managerId);
            if (!manager || manager.role !== "employee")
                return res.status(400).json({ message: "Manager must be an employee" });
            update.managerId = managerId;
        }
        // Remove availableSlots/availableTickets update logic
        if (totalSlots !== undefined) update.totalSlots = totalSlots;
        if (totalTickets !== undefined) update.totalTickets = totalTickets;
        if (priceMotorbike !== undefined) update.priceMotorbike = priceMotorbike;
        if (priceCar !== undefined) update.priceCar = priceCar;
        if (monthlyFeeMotorbike !== undefined) update.monthlyFeeMotorbike = monthlyFeeMotorbike;
        if (monthlyFeeCar !== undefined) update.monthlyFeeCar = monthlyFeeCar;
        const lot = await ParkingLot.findByIdAndUpdate(id, update, { new: true });
        if (!lot) return res.status(404).json({ message: "Not found" });
        res.json(lot);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// For admin
exports.deleteParkingLot = async (req, res) => {
    try {
        const { id } = req.params;
        const lot = await ParkingLot.findByIdAndDelete(id);
        if (!lot) return res.status(404).json({ message: "Not found" });
        res.json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// For employee
exports.getMyParkingLot = async (req, res) => {
    try {
        // Find the lot where this user is the manager
        const lot = await ParkingLot.findOne({ managerId: req.user.id });
        if (!lot) return res.status(404).json({ message: "No parking lot assigned to you" });
        res.json(lot);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// For admin: list all employees
exports.getAllEmployees = async (req, res) => {
    try {
        const employees = await User.find({ role: "employee" }, "_id username");
        res.json(employees);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
