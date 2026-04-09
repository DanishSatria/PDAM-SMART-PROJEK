"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, User, Receipt, LogOut } from "lucide-react";

const menu = [
    { name: "Dashboard", href: "/customer/dashboard", icon: LayoutDashboard },
    { name: "Profile", href: "/customer/profile", icon: User },
    { name: "Tagihan", href: "/customer/bills", icon: Receipt },
];

export default function CustomerSidebar() {
    const pathname = usePathname();
    const handleLogout = () => {
        document.cookie = "accessToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        localStorage.clear();
        window.location.href = "/sign-in";
    };

    return (
        <aside className="w-64 bg-white border-r border-gray-200 h-screen sticky top-0">
            <div className="p-6 border-b">
                <h1 className="text-xl font-bold text-blue-600">PDAM</h1>
                <p className="text-xs text-gray-500">Customer Area</p>
            </div>
            <nav className="p-4">
                {menu.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition ${
                                isActive ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-50"
                            }`}
                        >
                            <Icon className="h-5 w-5" />
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 w-full mt-4"
                >
                    <LogOut className="h-5 w-5" />
                    <span>Logout</span>
                </button>
            </nav>
        </aside>
    );
}