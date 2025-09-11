"use client";
import { useState } from "react";

export default function ParkingLotForm({ initialValues = {}, onSubmit, managers = [] }) {
    const [name, setName] = useState(initialValues.name || "");
    const [managerId, setManagerId] = useState(initialValues.managerId || "");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        await onSubmit({ name, managerId });
        setLoading(false);
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
            <label className="font-semibold">Name</label>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border p-2 rounded"
                required
            />
            <label className="font-semibold">Manager</label>
            <select
                value={managerId}
                onChange={(e) => setManagerId(e.target.value)}
                className="border p-2 rounded"
                required
            >
                <option value="">Select manager</option>
                {managers.map((m) => (
                    <option key={m._id} value={m._id}>
                        {m.username}
                    </option>
                ))}
            </select>
            <button
                type="submit"
                className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                disabled={loading}
            >
                {loading ? "Saving..." : "Submit"}
            </button>
        </form>
    );
}
