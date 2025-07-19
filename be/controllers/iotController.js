const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");

exports.receiveLicensePlateScan = async (req, res) => {
    try {
        // Example: { licensePlate: '30G-98765', imageUrl: 'http://...' }
        const { licensePlate, imageUrl, timestamp } = req.body;
        // TODO: Implement logic to process/store the scan (e.g., auto check-in, log, etc)
        res.json({ success: true, received: { licensePlate, imageUrl, timestamp } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.scanLicensePlate = async (req, res) => {
    try {
        // Multer puts the file at req.file.path
        const imagePath = req.file.path;
        const form = new FormData();
        form.append("upload", fs.createReadStream(imagePath));
        console.log(process.env.PLATE_RECOGNIZER_TOKEN);

        const apiRes = await axios.post("https://api.platerecognizer.com/v1/plate-reader/", form, {
            headers: {
                ...form.getHeaders(),
                Authorization: `Token ${process.env.PLATE_RECOGNIZER_TOKEN}`,
            },
        });
        res.json(apiRes.data);
    } catch (err) {
        if (err.response) {
            console.error("Plate Recognizer error:", err.response.status, err.response.data);
            res.status(500).json({ message: err.response.data });
        } else {
            console.error("Plate Recognizer error:", err.message);
            res.status(500).json({ message: err.message });
        }
    }
};
