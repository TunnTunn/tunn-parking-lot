require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const registerRoutes = require("./routes/index-route");
const bcrypt = require("bcryptjs");

const app = express();
app.use(express.json());
app.use(
    cors({
        origin: "http://localhost:3000",
        credentials: true,
    })
);

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error(err));

registerRoutes(app);

bcrypt.hash("123456", 10).then((hash) => {
    console.log(hash);
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});
