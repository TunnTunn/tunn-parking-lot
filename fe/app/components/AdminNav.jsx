"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const navItems = [
    { href: "/dashboard/admin/users", label: "Users", icon: "👥" },
    { href: "/dashboard/admin/vehicles", label: "Vehicles", icon: "🚗" },
    { href: "/dashboard/admin/subscriptions", label: "Subscriptions", icon: "📋" },
    { href: "/dashboard/admin/parkinglots", label: "Parking Lots", icon: "🅿️" },
    { href: "/dashboard/admin/lost-tickets", label: "Lost Ticket Reports", icon: "🎫" },
];

export default function AdminNav() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = () => {
        localStorage.removeItem("token");
        router.push("/login");
    };

    return (
        <nav className="flex flex-col w-56 min-h-screen bg-gray-100 p-4 gap-2 border-r">
            <div className="text-xl font-bold mb-6">Admin Panel</div>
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
