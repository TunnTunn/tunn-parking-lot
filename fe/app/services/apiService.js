import api from "../api/axios";

// Auth API
export const authAPI = {
    login: async (credentials) => {
        const response = await api.post("/auth/login", credentials);
        return response.data;
    },

    register: async (userData) => {
        const response = await api.post("/auth/register", userData);
        return response.data;
    },

    getUsers: async () => {
        const response = await api.get("/auth/users");
        return response.data;
    },
};

// Users API
export const usersAPI = {
    getAll: async () => {
        const response = await api.get("/users");
        return response.data;
    },

    create: async (userData) => {
        const response = await api.post("/users", userData);
        return response.data;
    },

    delete: async (userId) => {
        const response = await api.delete(`/users/${userId}`);
        return response.data;
    },
};

// Vehicles API
export const vehiclesAPI = {
    getAll: async () => {
        const response = await api.get("/vehicles");
        return response.data;
    },

    create: async (vehicleData) => {
        const response = await api.post("/vehicles", vehicleData);
        return response.data;
    },

    delete: async (vehicleId) => {
        const response = await api.delete(`/vehicles/${vehicleId}`);
        return response.data;
    },

    checkIn: async (data) => {
        const response = await api.post("/vehicles/checkin", data);
        return response.data;
    },

    checkOut: async (data) => {
        const response = await api.post("/vehicles/checkout", data);
        return response.data;
    },
};

// Parking Lots API
export const parkingLotsAPI = {
    getAll: async () => {
        const response = await api.get("/parking-lots");
        return response.data;
    },

    create: async (lotData) => {
        const response = await api.post("/parking-lots", lotData);
        return response.data;
    },

    delete: async (lotId) => {
        const response = await api.delete(`/parking-lots/${lotId}`);
        return response.data;
    },

    getMyLot: async () => {
        const response = await api.get("/parking-lots/my-lot");
        return response.data;
    },
};

// Subscriptions API
export const subscriptionsAPI = {
    getAll: async () => {
        const response = await api.get("/subscriptions");
        return response.data;
    },

    create: async (subscriptionData) => {
        const response = await api.post("/subscriptions", subscriptionData);
        return response.data;
    },

    delete: async (subscriptionId) => {
        const response = await api.delete(`/subscriptions/${subscriptionId}`);
        return response.data;
    },

    cancel: async (subscriptionId) => {
        const response = await api.post(`/subscriptions/cancel/${subscriptionId}`);
        return response.data;
    },
};

// Lost Tickets API
export const lostTicketsAPI = {
    getAll: async () => {
        const response = await api.get("/lost-tickets");
        return response.data;
    },

    report: async (reportData) => {
        const response = await api.post("/lost-tickets/report", reportData);
        return response.data;
    },

    updateStatus: async (reportId, status) => {
        const response = await api.patch(`/lost-tickets/${reportId}`, { status });
        return response.data;
    },

    resolve: async (reportId) => {
        const response = await api.post(`/lost-tickets/resolve/${reportId}`);
        return response.data;
    },
};
