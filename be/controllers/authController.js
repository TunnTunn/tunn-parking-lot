const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
    try {
        const { username, password, role } = req.body;
        if (!username || !password || !role) return res.status(400).json({ message: "Missing fields" });
        const existing = await User.findOne({ username });
        if (existing) return res.status(409).json({ message: "User exists" });
        const passwordHash = await bcrypt.hash(password, 10);
        const user = await User.create({ username, passwordHash, role });
        res.status(201).json({ id: user._id, username: user.username, role: user.role });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user) return res.status(401).json({ message: "Invalid credentials" });
        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) return res.status(401).json({ message: "Invalid credentials" });
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
        res.json({ token, user: { id: user._id, username: user.username, role: user.role } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// List all users (admin only)
exports.listUsers = async (req, res) => {
    try {
        const users = await User.find({}, "_id username role");
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
