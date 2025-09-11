"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const navItems = [
    { href: "/dashboard/employee/vehicles", label: "Dashboard", icon: "🏠" },
    { href: "/dashboard/employee/checkin", label: "Vehicle Check-in", icon: "📥" },
    { href: "/dashboard/employee/checkout", label: "Vehicle Check-out", icon: "📤" },
];

export default function EmployeeNav() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = () => {
        localStorage.removeItem("token");
        router.push("/login");
    };

    return (
        <nav className="flex flex-col w-56 min-h-screen bg-gray-100 p-4 gap-2 border-r">
            <div className="text-xl font-bold mb-6">Employee Panel</div>
            {navItems.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2 rounded hover:bg-blue-100 transition-colors font-medium flex items-center gap-2 ${
                        pathname === item.href ? "bg-blue-600 text-white" : "text-gray-800"
                    }`}
                >
                    <span>{item.icon}</span>
                    {item.label}
                </Link>
            ))}
            <button
                onClick={handleLogout}
                className="mt-auto px-3 py-2 rounded bg-red-500 text-white hover:bg-red-600 transition-colors font-medium"
            >
                Logout
            </button>
        </nav>
    );
}
