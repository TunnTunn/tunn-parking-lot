const jwt = require("jsonwebtoken");

exports.auth = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) return res.status(401).json({ message: "No token" });
    const token = authHeader.split(" ")[1];
    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch {
        res.status(401).json({ message: "Invalid token" });
    }
};

exports.requireRole = (role) => (req, res, next) => {
    if (req.user?.role !== role) return res.status(403).json({ message: "Forbidden" });
    next();
};

// Allow both admin and employee roles
exports.allowAdminOrEmployee = (req, res, next) => {
    if (req.user?.role === "admin" || req.user?.role === "employee") return next();
    return res.status(403).json({ message: "Forbidden" });
};
