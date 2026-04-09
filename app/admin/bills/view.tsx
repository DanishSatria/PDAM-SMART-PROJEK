"use client";

import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Eye, User, Hash, Calendar, Activity, DollarSign, CreditCard, CheckCircle, Clock, XCircle } from "lucide-react";
import { Bill } from "@/app/types";

const ViewBill = ({ bill }: { bill: Bill }) => {
    const [open, setOpen] = useState<boolean>(false);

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

    const getStatusIcon = (status: string) => {
        switch(status) {
            case "paid": return <CheckCircle className="w-5 h-5 text-green-600" />;
            case "unpaid": return <Clock className="w-5 h-5 text-yellow-600" />;
            case "overdue": return <XCircle className="w-5 h-5 text-red-600" />;
            default: return <Clock className="w-5 h-5 text-gray-600" />;
        }
    };

    const getStatusText = (status: string) => {
        switch(status) {
            case "paid": return "Lunas";
            case "unpaid": return "Belum Bayar";
            case "overdue": return "Terlambat";
            default: return status;
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors" title="View">
                    <Eye className="w-4 h-4 text-blue-600" />
                </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md bg-white border border-blue-100 rounded-2xl shadow-xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold text-gray-900">Bill Details</DialogTitle>
                </DialogHeader>
                
                <div className="space-y-4 my-4">
                    <div className="flex items-center gap-3 p-3 bg-blue-50/30 rounded-xl">
                        <User className="w-5 h-5 text-blue-500" />
                        <div>
                            <p className="text-xs text-gray-500">Customer Name</p>
                            <p className="font-medium text-gray-900">{bill.customer?.name || `Customer ID: ${bill.customer_id}`}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-blue-50/30 rounded-xl">
                        <Hash className="w-5 h-5 text-blue-500" />
                        <div>
                            <p className="text-xs text-gray-500">Measurement Number</p>
                            <p className="font-medium text-gray-900">{bill.measurement_number}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-blue-50/30 rounded-xl">
                        <Calendar className="w-5 h-5 text-blue-500" />
                        <div>
                            <p className="text-xs text-gray-500">Period</p>
                            <p className="font-medium text-gray-900">{getMonthName(bill.month)} {bill.year}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-blue-50/30 rounded-xl">
                        <Activity className="w-5 h-5 text-blue-500" />
                        <div>
                            <p className="text-xs text-gray-500">Usage Value</p>
                            <p className="font-medium text-gray-900">{bill.usage_value} m³</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-blue-50/30 rounded-xl">
                        <DollarSign className="w-5 h-5 text-blue-500" />
                        <div>
                            <p className="text-xs text-gray-500">Total Amount</p>
                            <p className="font-medium text-gray-900">{formatCurrency(bill.total_amount || bill.usage_value * 4100)}</p>
                        </div>
                    </div>

                    {/* Payment Status Section */}
                    <div className="border-t border-blue-100 pt-3">
                        <div className="flex items-center gap-3 p-3 rounded-xl"
                            style={{
                                backgroundColor: bill.status === 'paid' ? '#f0fdf4' : bill.status === 'overdue' ? '#fef2f2' : '#fefce8'
                            }}
                        >
                            {getStatusIcon(bill.status)}
                            <div className="flex-1">
                                <p className="text-xs text-gray-500">Payment Status</p>
                                <p className={`font-medium ${
                                    bill.status === 'paid' ? 'text-green-600' : 
                                    bill.status === 'overdue' ? 'text-red-600' : 'text-yellow-600'
                                }`}>
                                    {getStatusText(bill.status)}
                                </p>
                            </div>
                        </div>

                        {bill.status === "paid" && bill.payment_date && (
                            <div className="flex items-center gap-3 p-3 bg-green-50/30 rounded-xl mt-2">
                                <Calendar className="w-5 h-5 text-green-500" />
                                <div>
                                    <p className="text-xs text-gray-500">Payment Date</p>
                                    <p className="font-medium text-gray-900">
                                        {new Date(bill.payment_date).toLocaleDateString('id-ID', {
                                            day: 'numeric',
                                            month: 'long',
                                            year: 'numeric'
                                        })}
                                    </p>
                                </div>
                            </div>
                        )}

                        {bill.status === "paid" && bill.payment_method && (
                            <div className="flex items-center gap-3 p-3 bg-green-50/30 rounded-xl mt-2">
                                <CreditCard className="w-5 h-5 text-green-500" />
                                <div>
                                    <p className="text-xs text-gray-500">Payment Method</p>
                                    <p className="font-medium text-gray-900">
                                        {bill.payment_method === 'transfer' ? 'Transfer Bank' :
                                         bill.payment_method === 'virtual_account' ? 'Virtual Account' :
                                         bill.payment_method === 'cash' ? 'Tunai' :
                                         bill.payment_method === 'credit_card' ? 'Kartu Kredit' : bill.payment_method}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default ViewBill;