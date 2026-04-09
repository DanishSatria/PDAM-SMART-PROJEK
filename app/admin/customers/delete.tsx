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
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { Trash2, AlertTriangle } from "lucide-react";

const DeleteCustomer = ({ 
    customerId, 
    customerName 
}: { 
    customerId: number, 
    customerName: string 
}) => {
    const router = useRouter()
    const [open, setOpen] = useState<boolean>(false)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const handleSubmit = async (e: FormEvent) => {
        try {
            e.preventDefault()
            setIsLoading(true)

            const token = await getCookie("accessToken");
            const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/customers/${customerId}`;

            const response = await fetch(url, {
                method: "DELETE",
                headers: {
                    "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                    "Authorization": `Bearer ${token}`,
                }
            })
            const result = await response.json()
            if (result?.success) {
                toast.success(result.message)
                setOpen(false)
                setTimeout(() => router.refresh(), 1000);
            } else {
                toast.warning(result.message)
            }
        } catch (error) {
            toast.error(`Terjadi kesalahan`)
        } finally {
            setIsLoading(false)
        }
    }
    
    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger asChild>
                <Button 
                    variant="outline" 
                    onClick={() => setOpen(true)}
                    className="border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 
                             transition-all duration-200 flex items-center gap-2 text-sm h-9"
                >
                    <Trash2 className="w-3.5 h-3.5" />
                    Hapus
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-white border border-red-100 rounded-2xl shadow-xl max-w-md">
                <form onSubmit={handleSubmit}>
                    <AlertDialogHeader>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center">
                                <AlertTriangle className="w-6 h-6 text-red-500" />
                            </div>
                            <AlertDialogTitle className="text-xl font-bold text-gray-900">
                                Konfirmasi Hapus
                            </AlertDialogTitle>
                        </div>
                        <AlertDialogDescription className="text-gray-500">
                            Apakah Anda yakin ingin menghapus pelanggan <span className="font-semibold text-gray-900">{customerName}</span>? 
                            Tindakan ini tidak dapat dibatalkan.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="gap-2 mt-6">
                        <AlertDialogCancel 
                            className="border-blue-200 text-gray-700 hover:bg-blue-50 transition-all"
                        >
                            Batal
                        </AlertDialogCancel>
                        <Button 
                            type="submit"
                            disabled={isLoading}
                            className="bg-gradient-to-r from-red-600 to-red-500 text-white px-6 
                                     hover:from-red-700 hover:to-red-600 transition-all
                                     disabled:opacity-50 flex items-center gap-2"
                        >
                            {isLoading ? (
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            ) : (
                                "Ya, Hapus"
                            )}
                        </Button>
                    </AlertDialogFooter>
                </form>
            </AlertDialogContent>
        </AlertDialog>
    )
}

export default DeleteCustomer;