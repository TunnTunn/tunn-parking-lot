const Subscription = require("../models/Subscription");
const Vehicle = require("../models/Vehicle");

// Admin: create a monthly subscription for a vehicle in a lot
exports.createSubscription = async (req, res) => {
    try {
        let { vehicleId, parkingLotId, startDate, endDate, licensePlate, type } = req.body;
        if ((!vehicleId && !licensePlate) || !parkingLotId || !startDate || !endDate)
            return res.status(400).json({ message: "Missing fields" });
        // If licensePlate provided, create/find vehicle
        let vehicle;
        if (licensePlate) {
            vehicle = await Vehicle.findOne({ licensePlate, parkingLotId });
            if (!vehicle) {
                if (!type) return res.status(400).json({ message: "Missing vehicle type" });
                vehicle = await Vehicle.create({ licensePlate, type, parkingLotId });
            }
            vehicleId = vehicle._id;
        } else {
            vehicle = await Vehicle.findOne({ _id: vehicleId, parkingLotId });
        }
        if (!vehicle) return res.status(404).json({ message: "Vehicle not found in this lot" });
        // Prevent duplicate active sub for same vehicle (overlapping date)
        const overlap = await Subscription.findOne({
            vehicleId,
            isActive: true,
            $or: [{ startDate: { $lte: endDate }, endDate: { $gte: startDate } }],
        });
        if (overlap)
            return res.status(400).json({ message: "Vehicle already has an active subscription in this period" });
        const sub = await Subscription.create({ vehicleId, parkingLotId, startDate, endDate, isActive: true });
        res.status(201).json(sub);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Auto-expire/cancel subs when endDate passes
async function expireOldSubs() {
    await Subscription.updateMany({ isActive: true, endDate: { $lt: new Date() } }, { isActive: false });
}

// Admin/employee: get all subscriptions for a lot
exports.getAllSubscriptions = async (req, res) => {
    try {
        await expireOldSubs();
        const { parkingLotId } = req.query;
        const filter = {};
        if (parkingLotId) filter.parkingLotId = parkingLotId;
        const subs = await Subscription.find(filter).populate("vehicleId");
        res.json(subs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Admin: cancel a subscription
exports.cancelSubscription = async (req, res) => {
    try {
        await expireOldSubs();
        const { id } = req.params;
        const sub = await Subscription.findById(id);
        if (!sub) return res.status(404).json({ message: "Subscription not found" });
        sub.isActive = false;
        await sub.save();
        res.json(sub);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
