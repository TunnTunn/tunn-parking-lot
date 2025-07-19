const LostTicketReport = require("../models/LostTicketReport");

// Employee reports a lost ticket
exports.reportLostTicket = async (req, res) => {
    try {
        const { licensePlate, parkingLotId } = req.body;
        if (!licensePlate || !parkingLotId) return res.status(400).json({ message: "Missing fields" });
        const report = await LostTicketReport.create({
            licensePlate,
            reportedBy: req.user.id,
            parkingLotId,
        });
        res.status(201).json(report);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Admin views all lost ticket reports
exports.getAllReports = async (req, res) => {
    try {
        const reports = await LostTicketReport.find()
            .populate("reportedBy", "username")
            .populate("resolvedBy", "username");
        res.json(reports);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Admin resolves a lost ticket report
exports.resolveReport = async (req, res) => {
    try {
        const { id } = req.params;
        const report = await LostTicketReport.findById(id);
        if (!report) return res.status(404).json({ message: "Report not found" });
        if (report.resolved) return res.status(400).json({ message: "Already resolved" });
        report.resolved = true;
        report.resolvedBy = req.user.id;
        report.resolveTime = new Date();
        await report.save();
        res.json(report);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
