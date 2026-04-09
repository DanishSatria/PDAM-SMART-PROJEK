"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
    LayoutDashboard, 
    Users, 
    UserCircle, 
    Package, 
    User,
    Droplet,
    Receipt,
    Banknote
} from "lucide-react";

const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Data Admin", path: "/admin/data", icon: Users },
    { name: "Data Pelanggan", path: "/admin/customers", icon: UserCircle },
    { name: "Layanan", path: "/admin/services", icon: Package },
    { name: "Profile", path: "/admin/profile", icon: User },
    { name: "Tagihan", path: "/admin/bills", icon: Receipt },
    { name: "Pembayaran", path: "/admin/payments", icon: Banknote },
];

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    return (
        <div className="min-h-screen bg-white">
            {/* Sidebar */}
            <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-blue-100">
                <div className="p-6">
                    <div className="flex items-center gap-2 mb-8">
                        <div className="p-2 bg-gradient-to-br from-blue-600 to-blue-500 rounded-xl">
                            <Droplet className="w-6 h-6 text-white" />
                        </div>
                        <span className="font-bold text-gray-900">PDAM Admin</span>
                    </div>
                    
                    <nav className="space-y-1">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = pathname === item.path;
                            
                            return (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                                        ${isActive 
                                            ? "bg-gradient-to-r from-blue-50 to-blue-100/50 text-blue-600" 
                                            : "text-gray-600 hover:bg-blue-50/50"
                                        }`}
                                >
                                    <Icon className={`w-5 h-5 ${isActive ? "text-blue-600" : "text-gray-400"}`} />
                                    <span className="text-sm font-medium">{item.name}</span>
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </aside>

            {/* Main Content */}
            <main className="ml-64">
                {children}
            </main>
        </div>
    );
}