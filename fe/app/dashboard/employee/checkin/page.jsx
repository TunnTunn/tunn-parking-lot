"use client";
import { useState } from "react";
import axios from "../../../api/axios";
import toast from "react-hot-toast";

export default function VehicleCheckinPage() {
    const [licensePlate, setLicensePlate] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post("/vehicles/checkin", { licensePlate });
            toast.success("Vehicle checked in");
            setLicensePlate("");
        } catch (err) {
            toast.error(err.response?.data?.message || "Check-in failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-md mx-auto">
            <h1 className="text-2xl font-bold mb-4">Vehicle Check-in</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <label className="font-semibold">License Plate</label>
                <input
                    type="text"
                    value={licensePlate}
                    onChange={(e) => setLicensePlate(e.target.value)}
                    className="border p-2 rounded"
                    required
                />
                <button
                    type="submit"
                    className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                    disabled={loading}
                >
                    {loading ? "Checking in..." : "Check In"}
                </button>
            </form>
        </div>
    );
}
