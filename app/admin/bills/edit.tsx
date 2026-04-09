"use client";

import { getCookie } from "@/lib/client-cookies";
import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Edit2, Save, AlertCircle } from "lucide-react";
import { Bill } from "@/app/types";

const EditBill = ({ bill, onRefresh }: { bill: Bill; onRefresh: () => void }) => {
    const [open, setOpen] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [formData, setFormData] = useState({
        measurement_number: bill.measurement_number,
        month: bill.month,
        year: bill.year,
        usage_value: bill.usage_value
    });

    const validateForm = () => {
        const newErrors: Record<string, string> = {};
        
        if (!formData.measurement_number.trim()) {
            newErrors.measurement_number = "Measurement Number harus diisi";
        }
        
        if (formData.month < 1 || formData.month > 12) {
            newErrors.month = "Bulan harus antara 1-12";
        }
        
        if (formData.year < 1) {
            newErrors.year = "Tahun harus diisi";
        }
        
        if (formData.usage_value < 0.01) {
            newErrors.usage_value = "Usage Value minimal 0.01";
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        
        if (!validateForm()) {
            toast.error("Mohon lengkapi data dengan benar");
            return;
        }
        
        setIsLoading(true);
        
        try {
            const token = await getCookie('accessToken');
            const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_API_URL}/bills/${bill.id}`, {
                method: "PATCH",
                headers: {
                    "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData)
            });
            
            const result = await response.json();
            if (result?.success) {
                toast.success("Bill updated successfully");
                setOpen(false);
                onRefresh();
            } else {
                if (result?.errors) {
                    const serverErrors: Record<string, string> = {};
                    result.errors.forEach((err: any) => {
                        serverErrors[err.field] = err.message;
                    });
                    setErrors(serverErrors);
                    toast.error("Data tidak valid, silakan periksa kembali");
                } else {
                    toast.warning(result.message);
                }
            }
        } catch (error) {
            toast.error("Terjadi kesalahan");
        } finally {
            setIsLoading(false);
        }
    };

    const getMonthName = (month: number) => {
        const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
        return months[month - 1];
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                    <Edit2 className="w-4 h-4 text-blue-600" />
                </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md bg-white border border-blue-100 rounded-2xl shadow-xl">
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold text-gray-900">Edit Bill</DialogTitle>
                        <DialogDescription className="text-gray-500">
                            Edit tagihan untuk Customer ID: {bill.customer_id}
                        </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-4 my-4">
                        {/* Measurement Number */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Measurement Number</label>
                            <input
                                type="text"
                                value={formData.measurement_number}
                                onChange={(e) => setFormData({ ...formData, measurement_number: e.target.value })}
                                className={`w-full px-4 py-2.5 bg-white border rounded-xl focus:ring-2 focus:ring-blue-500
                                    ${errors.measurement_number ? 'border-red-500' : 'border-blue-200'}`}
                                placeholder="Contoh: METER-001"
                                required
                            />
                            {errors.measurement_number && (
                                <p className="text-xs text-red-500 flex items-center gap-1 mt-1">
                                    <AlertCircle className="w-3 h-3" />
                                    {errors.measurement_number}
                                </p>
                            )}
                        </div>

                        {/* Period */}
                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Month</label>
                                <select
                                    className={`w-full px-4 py-2.5 bg-white border rounded-xl focus:ring-2 focus:ring-blue-500
                                        ${errors.month ? 'border-red-500' : 'border-blue-200'}`}
                                    value={formData.month}
                                    onChange={(e) => setFormData({ ...formData, month: Number(e.target.value) })}
                                >
                                    <option value="1">Januari</option>
                                    <option value="2">Februari</option>
                                    <option value="3">Maret</option>
                                    <option value="4">April</option>
                                    <option value="5">Mei</option>
                                    <option value="6">Juni</option>
                                    <option value="7">Juli</option>
                                    <option value="8">Agustus</option>
                                    <option value="9">September</option>
                                    <option value="10">Oktober</option>
                                    <option value="11">November</option>
                                    <option value="12">Desember</option>
                                </select>
                                {errors.month && <p className="text-xs text-red-500">{errors.month}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Year</label>
                                <input
                                    type="number"
                                    value={formData.year}
                                    onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
                                    className={`w-full px-4 py-2.5 bg-white border rounded-xl focus:ring-2 focus:ring-blue-500
                                        ${errors.year ? 'border-red-500' : 'border-blue-200'}`}
                                    placeholder="Tahun"
                                    min="2000"
                                    max="2100"
                                    required
                                />
                                {errors.year && <p className="text-xs text-red-500">{errors.year}</p>}
                            </div>
                        </div>

                        {/* Usage Value */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Usage Value (m³)</label>
                            <input
                                type="number"
                                step="0.01"
                                value={formData.usage_value}
                                onChange={(e) => setFormData({ ...formData, usage_value: parseFloat(e.target.value) })}
                                className={`w-full px-4 py-2.5 bg-white border rounded-xl focus:ring-2 focus:ring-blue-500
                                    ${errors.usage_value ? 'border-red-500' : 'border-blue-200'}`}
                                placeholder="Contoh: 30.5"
                                required
                            />
                            {errors.usage_value && (
                                <p className="text-xs text-red-500 flex items-center gap-1 mt-1">
                                    <AlertCircle className="w-3 h-3" />
                                    {errors.usage_value}
                                </p>
                            )}
                        </div>

                        {/* Display Info (Read Only) */}
                        <div className="bg-blue-50/30 rounded-xl p-3">
                            <p className="text-xs text-gray-500">Current Bill Info</p>
                            <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                                <div>
                                    <span className="text-gray-500">Customer ID:</span>
                                    <span className="ml-2 font-medium">{bill.customer_id}</span>
                                </div>
                                <div>
                                    <span className="text-gray-500">Period:</span>
                                    <span className="ml-2 font-medium">{getMonthName(bill.month)} {bill.year}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <DialogFooter className="gap-2">
                        <DialogClose asChild>
                            <Button variant="outline" className="border-blue-200">Cancel</Button>
                        </DialogClose>
                        <Button type="submit" disabled={isLoading} className="bg-linear-to-r from-blue-600 to-blue-500">
                            {isLoading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Save className="w-4 h-4" /> Update</>}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default EditBill;