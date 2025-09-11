"use client";
import { useState, useEffect } from "react";
import axios from "../../../api/axios";
import toast from "react-hot-toast";

export default function VehicleCheckoutPage() {
    const [licensePlate, setLicensePlate] = useState("");
    const [parkingLotId, setParkingLotId] = useState("");
    const [lots, setLots] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function fetchLots() {
            try {
                const res = await axios.get("/parking-lots/me"); // Only fetch assigned lot
                setLots([res.data]);
                setParkingLotId(res.data._id);
            } catch (err) {
                toast.error("Failed to load your parking lot");
            }
        }
        fetchLots();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post("/vehicles/checkout", { licensePlate, parkingLotId });
            toast.success("Vehicle checked out");
            setLicensePlate("");
        } catch (err) {
            toast.error(err.response?.data?.message || "Check-out failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-md mx-auto">
            <h1 className="text-2xl font-bold mb-4">Vehicle Check-out</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <label className="font-semibold">License Plate</label>
                <input
                    type="text"
                    value={licensePlate}
                    onChange={(e) => setLicensePlate(e.target.value)}
                    className="border p-2 rounded"
                    required
                />
                <label className="font-semibold">Parking Lot</label>
                <input type="text" value={lots[0]?.name || ""} className="border p-2 rounded bg-gray-100" disabled />
                <button
                    type="submit"
                    className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                    disabled={loading}
                >
                    {loading ? "Checking out..." : "Check Out"}
                </button>
            </form>
        </div>
    );
}
