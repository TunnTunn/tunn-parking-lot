"use client";
import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";

export default function DashboardLayout({ children }) {
    const pathname = usePathname();

    // Check if current path is dashboard
    const isDashboard = pathname.startsWith("/dashboard");

    if (isDashboard) {
        // Dashboard layout - no header/footer
        return <div className="min-h-screen">{children}</div>;
    }

    // Regular layout with header/footer
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <div className="flex-1">{children}</div>
            <Footer />
        </div>
    );
}
