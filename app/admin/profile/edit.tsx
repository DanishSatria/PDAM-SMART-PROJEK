"use client";

import { Admin } from "@/app/types";
import { getCookie } from "@/lib/client-cookies";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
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
import { User, Phone, Save, Edit2, AlertCircle } from "lucide-react";

const EditAdminProfile = ({ admin }: { admin: Admin }) => {
    const router = useRouter()
    const [open, setOpen] = useState<boolean>(false)
    const [name, setName] = useState<string>(admin.name)
    const [phone, setPhone] = useState<string>(admin.phone || "")
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const openModal = () => {
        setOpen(true)
        setName(admin.name)
        setPhone(admin.phone || "")
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        if (!name.trim()) {
            toast.error("Nama lengkap tidak boleh kosong")
            return
        }
        setIsLoading(true)
        try {
            const token = await getCookie('accessToken');
            const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/admins/${admin.id}`;
            const payload = JSON.stringify({ name, phone })

            const response = await fetch(url, {
                method: "PATCH",
                headers: {
                    "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
                body: payload
            })

            const result = await response.json()
            if (result?.success) {
                toast.success("Profile berhasil diupdate")
                setOpen(false)
                router.refresh()
            } else {
                toast.warning(result.message || "Gagal mengupdate profile")
            }
        } catch (error) {
            toast.error("Terjadi kesalahan")
        } finally {
            setIsLoading(false)
        }
    }
    
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button 
                    onClick={openModal} 
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 rounded-xl 
                             hover:from-cyan-600 hover:to-blue-600 transition-all shadow-md shadow-cyan-500/20 
                             flex items-center gap-2"
                >
                    <Edit2 className="w-4 h-4" />
                    Edit Profile
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md bg-slate-900 border border-white/10 rounded-2xl shadow-2xl text-white">
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold text-white">
                            Edit Profile Admin
                        </DialogTitle>
                        <DialogDescription className="text-slate-400">
                            Ubah informasi profile Anda
                        </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-4 my-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                                <User className="w-4 h-4 text-cyan-400" />
                                Nama Lengkap <span className="text-red-400">*</span>
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-800 border border-white/10 rounded-xl text-white 
                                         focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                                placeholder="Masukkan nama lengkap"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                                <User className="w-4 h-4 text-cyan-400" />
                                Username
                            </label>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={admin.user.username}
                                    disabled
                                    className="w-full px-4 py-2.5 bg-slate-800/50 border border-white/10 rounded-xl text-slate-400 cursor-not-allowed"
                                />
                                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                                    <span className="text-xs text-slate-500 bg-slate-700 px-2 py-1 rounded-full flex items-center gap-1">
                                        <AlertCircle className="w-3 h-3" />
                                        Read only
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                                <Phone className="w-4 h-4 text-cyan-400" />
                                Nomor Telepon
                            </label>
                            <input
                                type="text"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full px-4 py-2.5 bg-slate-800 border border-white/10 rounded-xl text-white 
                                         focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                                placeholder="Masukkan nomor telepon"
                            />
                        </div>

                        <div className="bg-cyan-500/10 rounded-xl p-3 border border-cyan-500/20">
                            <div className="flex items-start gap-2">
                                <AlertCircle className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                                <p className="text-xs text-slate-400">
                                    Username tidak dapat diubah. Untuk reset password, hubungi super admin.
                                </p>
                            </div>
                        </div>
                    </div>

                    <DialogFooter className="gap-2">
                        <DialogClose asChild>
                            <Button 
                                variant="outline"
                                className="border-white/10 text-slate-300 hover:bg-white/10 transition-all"
                            >
                                Batal
                            </Button>
                        </DialogClose>
                        <Button 
                            type="submit"
                            disabled={isLoading}
                            className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 
                                     hover:from-cyan-600 hover:to-blue-600 transition-all
                                     disabled:opacity-50 flex items-center gap-2"
                        >
                            {isLoading ? (
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            ) : (
                                <>
                                    <Save className="w-4 h-4" />
                                    Simpan
                                </>
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default EditAdminProfile;