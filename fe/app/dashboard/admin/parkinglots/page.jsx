"use client";
import { useState, useEffect } from "react";
import axios from "../../../api/axios";
import toast from "react-hot-toast";

export default function AdminParkingLotsPage() {
    const [parkingLots, setParkingLots] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        location: "",
        totalSpaces: "",
        hourlyRate: "",
        description: "",
    });

    useEffect(() => {
        fetchParkingLots();
    }, []);

    const fetchParkingLots = async () => {
        try {
            const response = await axios.get("/parking-lots");
            setParkingLots(response.data);
        } catch (err) {
            toast.error("Failed to fetch parking lots");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("/parking-lots", formData);
            toast.success("Parking lot created successfully");
            setFormData({ name: "", location: "", totalSpaces: "", hourlyRate: "", description: "" });
            setShowAddForm(false);
            fetchParkingLots();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to create parking lot");
        }
    };

    const handleDelete = async (parkingLotId) => {
        if (!confirm("Are you sure you want to delete this parking lot?")) return;

        try {
            await axios.delete(`/parking-lots/${parkingLotId}`);
            toast.success("Parking lot deleted successfully");
            fetchParkingLots();
        } catch (err) {
            toast.error("Failed to delete parking lot");
        }
    };

    if (loading) {
        return (
            <div className="p-8">
                <h1 className="text-2xl font-bold mb-4">Parking Lots Management</h1>
                <div className="text-center">Loading...</div>
            </div>
        );
    }

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Parking Lots Management</h1>
                <button
                    onClick={() => setShowAddForm(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Add New Parking Lot
                </button>
            </div>

            {showAddForm && (
                <div className="bg-white p-6 rounded-lg shadow mb-6">
                    <h2 className="text-lg font-semibold mb-4">Add New Parking Lot</h2>
                    <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Name</label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full border p-2 rounded"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Location</label>
                            <input
                                type="text"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                className="w-full border p-2 rounded"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Total Spaces</label>
                            <input
                                type="number"
                                value={formData.totalSpaces}
                                onChange={(e) => setFormData({ ...formData, totalSpaces: e.target.value })}
                                className="w-full border p-2 rounded"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Hourly Rate ($)</label>
                            <input
                                type="number"
                                step="0.01"
                                value={formData.hourlyRate}
                                onChange={(e) => setFormData({ ...formData, hourlyRate: e.target.value })}
                                className="w-full border p-2 rounded"
                                required
                            />
                        </div>
                        <div className="col-span-2">
                            <label className="block text-sm font-medium mb-1">Description</label>
                            <textarea
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="w-full border p-2 rounded"
                                rows="3"
                                required
                            />
                        </div>
                        <div className="col-span-2 flex gap-2">
                            <button
                                type="submit"
                                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                            >
                                Create Parking Lot
                            </button>
                            <button
                                type="button"
                                onClick={() => setShowAddForm(false)}
                                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Name
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Location
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Total Spaces
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Available Spaces
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Hourly Rate
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {parkingLots.map((lot) => (
                            <tr key={lot._id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                    {lot.name}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{lot.location}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{lot.totalSpaces}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {lot.availableSpaces || lot.totalSpaces}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${lot.hourlyRate}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <button
                                        onClick={() => handleDelete(lot._id)}
                                        className="text-red-600 hover:text-red-900"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
