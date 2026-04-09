"use client";

import { useState, useEffect, useCallback } from "react";
import { getCookie } from "@/lib/client-cookies";
import { 
    Receipt, 
    Search, 
    Plus,
    ChevronLeft,
    ChevronRight,
    Edit2,
    Trash2,
    Eye
} from "lucide-react";
import { toast } from "sonner";
import { Bill } from "@/app/types";
import AddBill from "./add"; 
import EditBill from "./edit";
import DeleteBill from "./delete";
import ViewBill from "./view";

export default function BillsPage() {
    const [bills, setBills] = useState<Bill[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const itemsPerPage = 10;

    const fetchBills = useCallback(async () => {
        setIsLoading(true);
        try {
            const token = await getCookie('accessToken');
            const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/bills?page=${currentPage}&limit=${itemsPerPage}&search=${search}`;
            
            const response = await fetch(url, {
                headers: {
                    "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                    "Authorization": `Bearer ${token}`,
                }
            });
            
            const result = await response.json();
            
            if (result?.success) {
                setBills(result.data);
                setTotalCount(result.count);
                setTotalPages(Math.ceil(result.count / itemsPerPage));
            } else {
                toast.error(result.message || "Gagal memuat data tagihan");
            }
        } catch (error) {
            console.error("Error fetching bills:", error);
            toast.error("Terjadi kesalahan saat memuat data");
        } finally {
            setIsLoading(false);
        }
    }, [currentPage, search]);

    useEffect(() => {
        fetchBills();
    }, [fetchBills]);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(amount);
    };

    const getMonthName = (month: number) => {
        const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
        return months[month - 1];
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="border-b border-blue-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
                <div className="px-8 py-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-400 rounded-xl shadow-md shadow-blue-200">
                            <Receipt className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Tagihan</h1>
                            <p className="text-sm text-gray-500 mt-1">Kelola informasi tagihan pelanggan</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="p-8">
                {/* Search and Add Section */}
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-6">
                    <div className="relative w-full sm:w-96">
                        <input
                            type="text"
                            placeholder="Cari tagihan..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-blue-200 rounded-xl 
                                     text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 
                                     focus:border-transparent transition-all"
                        />
                        <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    </div>
                    <AddBill onRefresh={fetchBills} />
                </div>

                {/* Bills Table */}
                <div className="bg-white border border-blue-100 rounded-2xl overflow-hidden">
                    {isLoading ? (
                        <div className="p-12 text-center">
                            <div className="inline-block w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-gray-500 mt-2">Memuat data...</p>
                        </div>
                    ) : bills.length === 0 ? (
                        <div className="p-12 text-center">
                            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Receipt className="w-8 h-8 text-blue-400" />
                            </div>
                            <p className="text-gray-500">Tidak ada data tagihan</p>
                        </div>
                    ) : (
                        <>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-blue-50/50 border-b border-blue-100">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">No</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Customer Name</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Measurement Number</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Period</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Usage Value</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Total Amount</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Access</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-blue-100">
                                        {bills.map((bill, index) => (
                                            <tr key={bill.id} className="hover:bg-blue-50/30 transition-colors">
                                                <td className="px-6 py-4 text-sm text-gray-500">
                                                    {(currentPage - 1) * itemsPerPage + index + 1}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                       
                                                        <span className="font-medium text-gray-900">
                                                            {bill.customer?.name || `Customer ID: ${bill.customer_id}`}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {bill.measurement_number}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {getMonthName(bill.month)} {bill.year}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {bill.usage_value} m³
                                                </td>
                                                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                                    {formatCurrency(bill.total_amount || bill.usage_value * 4100)}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex gap-1">
                                                        <ViewBill bill={bill} />
                                                        <EditBill bill={bill} onRefresh={fetchBills} />
                                                        <DeleteBill billId={bill.id} billName={bill.customer?.name || `Customer ${bill.customer_id}`} onRefresh={fetchBills} />
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="p-4 border-t border-blue-100 flex items-center justify-between">
                                    <p className="text-sm text-gray-500">
                                        Total {totalCount} data
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                            disabled={currentPage === 1}
                                            className="p-2 rounded-lg border border-blue-200 text-blue-600 
                                                     hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed
                                                     transition-all"
                                        >
                                            <ChevronLeft className="w-4 h-4" />
                                        </button>
                                        <span className="px-3 py-1 text-sm text-gray-600">
                                            {currentPage} / {totalPages}
                                        </span>
                                        <button
                                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                            disabled={currentPage === totalPages}
                                            className="p-2 rounded-lg border border-blue-200 text-blue-600 
                                                     hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed
                                                     transition-all"
                                        >
                                            <ChevronRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}