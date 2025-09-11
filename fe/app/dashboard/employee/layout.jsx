"use client";
import EmployeeNav from "../../components/EmployeeNav";

export default function EmployeeDashboardLayout({ children }) {
    return (
        <div className="flex min-h-screen">
            <EmployeeNav />
            <main className="flex-1 p-8 bg-gray-50">{children}</main>
        </div>
    );
}
