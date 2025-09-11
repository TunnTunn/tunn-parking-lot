"use client";
import AdminNav from "../../components/AdminNav";

export default function AdminDashboardLayout({ children }) {
    return (
        <div className="flex min-h-screen">
            <AdminNav />
            <main className="flex-1 p-8 bg-gray-50">{children}</main>
        </div>
    );
}
