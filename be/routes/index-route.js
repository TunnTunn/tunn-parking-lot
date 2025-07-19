const authRoutes = require("./auth-route");
const parkingLotRoutes = require("./parkingLot-route");
const vehicleRoutes = require("./vehicle-route");
const lostTicketRoutes = require("./lostTicket-route");
const subscriptionRoutes = require("./subscription-route");
const usersRoutes = require("./users-route");
const iotRoutes = require("./iot-route");

module.exports = (app) => {
    app.use("/api/auth", authRoutes);
    app.use("/api/users", usersRoutes);
    app.use("/api/parking-lots", parkingLotRoutes);
    app.use("/api/vehicles", vehicleRoutes);
    app.use("/api/lost-tickets", lostTicketRoutes);
    app.use("/api/subscriptions", subscriptionRoutes);
    app.use("/api/iot", iotRoutes);
};
