"use client"

import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { getCookie } from "@/lib/client-cookies";
import { useState } from "react";
import { toast } from "sonner";
import { Trash2, AlertTriangle } from "lucide-react";

const DeleteBill = ({ billId, billName, onRefresh }: { billId: number; billName: string; onRefresh: () => void }) => {
    const [open, setOpen] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleDelete = async () => {
        setIsLoading(true);
        try {
            const token = await getCookie("accessToken");
            const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_API_URL}/bills/${billId}`, {
                method: "DELETE",
                headers: {
                    "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                    "Authorization": `Bearer ${token}`,
                }
            });
            const result = await response.json();
            if (result?.success) {
                toast.success("Bill deleted successfully");
                setOpen(false);
                onRefresh();
            } else {
                toast.warning(result.message || "Failed to delete bill");
            }
        } catch (error) {
            toast.error("Terjadi kesalahan");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger asChild>
                <button className="p-2 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                    <Trash2 className="w-4 h-4 text-red-600" />
                </button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-white border border-red-100 rounded-2xl shadow-xl max-w-md">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center">
                        <AlertTriangle className="w-6 h-6 text-red-500" />
                    </div>
                    <AlertDialogTitle className="text-xl font-bold text-gray-900">Confirm Delete</AlertDialogTitle>
                </div>
                <AlertDialogDescription className="text-gray-500">
                    Are you sure you want to delete bill for <span className="font-semibold text-gray-900">{billName}</span>? 
                    This action cannot be undone.
                </AlertDialogDescription>
                <AlertDialogFooter className="gap-2 mt-6">
                    <AlertDialogCancel className="border-blue-200">Cancel</AlertDialogCancel>
                    <Button onClick={handleDelete} disabled={isLoading} className="bg-linear-to-r from-red-600 to-red-500">
                        {isLoading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : "Yes, Delete"}
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};

export default DeleteBill;