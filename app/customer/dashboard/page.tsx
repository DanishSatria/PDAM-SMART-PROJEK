import { Metadata } from "next";
import { getCookies } from "@/lib/server-cookie";
import { Customer, Bill } from "@/app/types";

export const metadata: Metadata = {
    title: "Dashboard - Customer",
};

async function getCustomer(): Promise<Customer | null> {
    const token = await getCookies("accessToken");
    if (!token) return null;
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API_URL}/customers/me`, {
        headers: {
            "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
            Authorization: `Bearer ${token}`,
        },
    });
    const data = await res.json();
    if (data.success) return data.data;
    return null;
}

async function getRecentBills(customerId: number): Promise<Bill[]> {
    const token = await getCookies("accessToken");
    const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/bills?customer_id=${customerId}&limit=5&page=1`;
    const res = await fetch(url, {
        headers: {
            "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
            Authorization: `Bearer ${token}`,
        },
    });
    const data = await res.json();
    return data.success ? data.data : [];
}

export default async function CustomerDashboardPage() {
    const customer = await getCustomer();
    let recentBills: Bill[] = [];
    let totalUnpaid = 0;
    let totalAmount = 0;
    if (customer) {
        recentBills = await getRecentBills(customer.id);
        totalUnpaid = recentBills.filter(b => b.status !== "paid").length;
        totalAmount = recentBills.reduce((sum, b) => sum + (b.total_amount || 0), 0);
    }
}