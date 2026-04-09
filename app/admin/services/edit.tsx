"use client"

import { Services } from "@/app/types";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { getCookie } from "@/lib/client-cookies";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { Package, DollarSign, Activity, TrendingUp, Edit2 } from "lucide-react";

const EditService = ({
    selectedData
}: {
    selectedData: Services
}) => {
    const router = useRouter()
    const [open, setOpen] = useState<boolean>(false)
    const [name, setName] = useState<string>("")
    const [min_usage, setMinUsage] = useState<number>(0)
    const [max_usage, setMaxUsage] = useState<number>(0)
    const [price, setPrice] = useState<number>(0)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const openModal = () => {
        setOpen(true)
        setName(selectedData.name)
        setMinUsage(selectedData.min_usage)
        setMaxUsage(selectedData.max_usage)
        setPrice(selectedData.price)
    }

    const handleSubmit = async (e: FormEvent) => {
        try {
            e.preventDefault()
            setIsLoading(true)

            const token = await getCookie("accessToken");
            const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/services/${selectedData.id}`;
            const payload = JSON.stringify({
                name,
                min_usage,
                max_usage,
                price
            })

            const response = await fetch(url, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                    "Authorization": `Bearer ${token}`,
                },
                body: payload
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
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button 
                    onClick={openModal} 
                    variant="outline"
                    className="border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-300 
                             transition-all duration-300 flex items-center gap-2"
                >
                    <Edit2 className="w-4 h-4" />
                    Edit
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md glass-card border-0">
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">
                            Edit Layanan
                        </DialogTitle>
                        <DialogDescription className="text-gray-600">
                            Ubah informasi layanan {selectedData.name}
                        </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-4 my-4">
                        {/* Service Name */}
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                <Package className="w-4 h-4 text-blue-600" />
                                Nama Layanan
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full p-3 bg-white/50 border border-blue-200 rounded-xl text-gray-900 
                                         focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
                                         transition-all duration-300"
                                placeholder="Contoh: Rumah Tangga, Industri, dll"
                                required
                            />
                        </div>

                        {/* Price */}
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                <DollarSign className="w-4 h-4 text-blue-600" />
                                Harga per m³ (Rp)
                            </label>
                            <input
                                type="number"
                                value={price}
                                onChange={(e) => setPrice(Number(e.target.value))}
                                className="w-full p-3 bg-white/50 border border-blue-200 rounded-xl text-gray-900 
                                         focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
                                         transition-all duration-300"
                                placeholder="Masukkan harga"
                                min="0"
                                required
                            />
                        </div>

                        {/* Min Usage */}
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                <Activity className="w-4 h-4 text-blue-600" />
                                Pemakaian Minimum (m³)
                            </label>
                            <input
                                type="number"
                                value={min_usage}
                                onChange={(e) => setMinUsage(Number(e.target.value))}
                                className="w-full p-3 bg-white/50 border border-blue-200 rounded-xl text-gray-900 
                                         focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
                                         transition-all duration-300"
                                placeholder="Contoh: 0"
                                min="0"
                                required
                            />
                        </div>

                        {/* Max Usage */}
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                <TrendingUp className="w-4 h-4 text-blue-600" />
                                Pemakaian Maximum (m³)
                            </label>
                            <input
                                type="number"
                                value={max_usage}
                                onChange={(e) => setMaxUsage(Number(e.target.value))}
                                className="w-full p-3 bg-white/50 border border-blue-200 rounded-xl text-gray-900 
                                         focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
                                         transition-all duration-300"
                                placeholder="Contoh: 100"
                                min="0"
                                required
                            />
                        </div>
                    </div>

                    <DialogFooter className="gap-2">
                        <DialogClose asChild>
                            <Button 
                                variant="outline"
                                className="border-blue-200 text-gray-700 hover:bg-blue-50 transition-all duration-300"
                            >
                                Batal
                            </Button>
                        </DialogClose>
                        <Button 
                            type="submit"
                            disabled={isLoading}
                            className="bg-gradient-to-r from-green-600 to-green-500 text-white px-6 
                                     hover:from-green-700 hover:to-green-600 transition-all duration-300
                                     disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                                "Update Layanan"
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default EditService;