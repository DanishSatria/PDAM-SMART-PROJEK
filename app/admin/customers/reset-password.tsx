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
import { Key, Eye, EyeOff } from "lucide-react";

const ResetPasswordCustomer = ({ 
    customerId, 
    customerName 
}: { 
    customerId: number, 
    customerName: string 
}) => {
    const router = useRouter()
    const [open, setOpen] = useState<boolean>(false)
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [newPassword, setNewPassword] = useState<string>("")
    const [confirmPassword, setConfirmPassword] = useState<string>("")
    
    // State untuk toggle visibility
    const [showNewPassword, setShowNewPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const handleSubmit = async (e: FormEvent) => {
        try {
            e.preventDefault()
            
            if (newPassword !== confirmPassword) {
                toast.error("Password tidak cocok")
                return
            }

            if (newPassword.length < 6) {
                toast.error("Password minimal 6 karakter")
                return
            }

            setIsLoading(true)

            const token = await getCookie("accessToken");
            // Coba beberapa endpoint yang mungkin tersedia
            const endpoints = [
                `${process.env.NEXT_PUBLIC_BASE_API_URL}/customers/${customerId}/reset-password`,
                `${process.env.NEXT_PUBLIC_BASE_API_URL}/auth/reset-password/${customerId}`,
                `${process.env.NEXT_PUBLIC_BASE_API_URL}/users/${customerId}/reset-password`,
                `${process.env.NEXT_PUBLIC_BASE_API_URL}/customers/${customerId}` // PATCH untuk update password
            ];

            let success = false;
            let responseData;

            // Coba setiap endpoint
            for (const url of endpoints) {
                try {
                    const response = await fetch(url, {
                        method: "PATCH", // Coba PATCH dulu
                        headers: {
                            "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                            "Authorization": `Bearer ${token}`,
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({ password: newPassword })
                    });

                    if (response.ok) {
                        success = true;
                        responseData = await response.json();
                        break;
                    }
                } catch (error) {
                    console.log(`Endpoint ${url} failed`);
                }
            }

            if (success) {
                toast.success("Password berhasil direset");
                setOpen(false);
                setNewPassword("");
                setConfirmPassword("");
                setTimeout(() => router.refresh(), 1000);
            } else {
                toast.warning("Fitur reset password belum tersedia. Silahkan hubungi administrator.");
            }
        } catch (error) {
            toast.error(`Terjadi kesalahan`);
        } finally {
            setIsLoading(false);
        }
    }
    
    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger asChild>
                <Button 
                    variant="outline" 
                    onClick={() => setOpen(true)}
                    className="border-yellow-200 text-yellow-600 hover:bg-yellow-50 hover:border-yellow-300 
                             transition-all duration-200 flex items-center gap-1.5 text-xs h-8 px-3"
                >
                    <Key className="w-3.5 h-3.5" />
                    Reset Password
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-white border border-yellow-100 rounded-2xl shadow-xl max-w-md">
                <form onSubmit={handleSubmit}>
                    <AlertDialogHeader>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-yellow-50 rounded-full flex items-center justify-center">
                                <Key className="w-6 h-6 text-yellow-500" />
                            </div>
                            <AlertDialogTitle className="text-xl font-bold text-gray-900">
                                Reset Password
                            </AlertDialogTitle>
                        </div>
                        <AlertDialogDescription className="text-gray-500">
                            Reset password untuk pelanggan <span className="font-semibold text-gray-900">{customerName}</span>
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    
                    <div className="space-y-4 my-4">
                        {/* New Password with Toggle */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">
                                Password Baru
                            </label>
                            <div className="relative">
                                <input
                                    type={showNewPassword ? "text" : "password"}
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    className="w-full px-4 py-2.5 bg-white border border-yellow-200 rounded-xl text-gray-900 
                                             focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent
                                             pr-12"
                                    placeholder="Minimal 6 karakter"
                                    minLength={6}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowNewPassword(!showNewPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-yellow-600 transition-colors"
                                >
                                    {showNewPassword ? (
                                        <EyeOff className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password with Toggle */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">
                                Konfirmasi Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full px-4 py-2.5 bg-white border border-yellow-200 rounded-xl text-gray-900 
                                             focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent
                                             pr-12"
                                    placeholder="Konfirmasi password baru"
                                    minLength={6}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-yellow-600 transition-colors"
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    <AlertDialogFooter className="gap-2 mt-6">
                        <AlertDialogCancel 
                            className="border-blue-200 text-gray-700 hover:bg-blue-50 transition-all"
                            onClick={() => {
                                setNewPassword("")
                                setConfirmPassword("")
                            }}
                        >
                            Batal
                        </AlertDialogCancel>
                        <Button 
                            type="submit"
                            disabled={isLoading}
                            className="bg-linear-to-r from-yellow-600 to-yellow-500 text-white px-6 
                                     hover:from-yellow-700 hover:to-yellow-600 transition-all
                                     disabled:opacity-50 flex items-center gap-2"
                        >
                            {isLoading ? (
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            ) : (
                                "Reset Password"
                            )}
                        </Button>
                    </AlertDialogFooter>
                </form>
            </AlertDialogContent>
        </AlertDialog>
    )
}

export default ResetPasswordCustomer;