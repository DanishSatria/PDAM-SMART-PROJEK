"use client"

import { Services } from "@/app/types";
import {
    AlertDialog,
    AlertDialogAction,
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

const DeleteService = ({ selectedData }: { selectedData: Services }) => {
    const router = useRouter()
    const [open, setOpen] = useState<boolean>(false)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const openModal = () => {
        setOpen(true)
    }

    const handleSubmit = async (e: FormEvent) => {
        try {
            e.preventDefault()
            setIsLoading(true)

            const token = await getCookie("accessToken");
            const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/services/${selectedData.id}`;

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
            toast.error(`Sorry, something went wrong`)
        } finally {
            setIsLoading(false)
        }
    }
    
    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger asChild>
                <Button 
                    variant="outline" 
                    onClick={openModal}
                    className="border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 
                             transition-all duration-300 flex items-center gap-2"
                >
                    <Trash2 className="w-4 h-4" />
                    Hapus
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="glass-card border-0">
                <form onSubmit={handleSubmit}>
                    <AlertDialogHeader>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                                <AlertTriangle className="w-6 h-6 text-red-600" />
                            </div>
                            <AlertDialogTitle className="text-xl font-bold text-gray-800">
                                Konfirmasi Hapus
                            </AlertDialogTitle>
                        </div>
                        <AlertDialogDescription className="text-gray-600">
                            Apakah Anda yakin ingin menghapus layanan <span className="font-semibold text-gray-800">{selectedData.name}</span>? 
                            Tindakan ini tidak dapat dibatalkan dan akan menghapus data layanan secara permanen dari server.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="gap-2 mt-6">
                        <AlertDialogCancel 
                            className="border-blue-200 text-gray-700 hover:bg-blue-50 transition-all duration-300"
                        >
                            Batal
                        </AlertDialogCancel>
                        <Button 
                            type="submit"
                            disabled={isLoading}
                            className="bg-gradient-to-r from-red-600 to-red-500 text-white px-6 
                                     hover:from-red-700 hover:to-red-600 transition-all duration-300
                                     disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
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

export default DeleteService;