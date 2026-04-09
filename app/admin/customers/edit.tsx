"use client";

import { Customer, Services } from "@/app/types";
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
import { UserCircle, Phone, MapPin, Hash, Package, Edit2, Save } from "lucide-react";

const EditCustomer = ({
    customer,
    serviceData
}: {
    customer: Customer,
    serviceData: Services[]
}) => {
    const router = useRouter()
    const [open, setOpen] = useState<boolean>(false)
    const [name, setName] = useState<string>(customer.name)
    const [phone, setPhone] = useState<string>(customer.phone || "")
    const [address, setAddress] = useState<string>(customer.address || "")
    const [customer_number, setCustomerNumber] = useState<string>(customer.customer_number)
    const [service_id, setServiceId] = useState<number>(customer.service_id || 0)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const openModal = () => {
        setOpen(true)
        setName(customer.name)
        setPhone(customer.phone || "")
        setAddress(customer.address || "")
        setCustomerNumber(customer.customer_number)
        setServiceId(customer.service_id || 0)
    }

    const handleSubmit = async (e: FormEvent) => {
        try {
            e.preventDefault()
            setIsLoading(true)
            const token = await getCookie('accessToken');
            const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/customers/${customer.id}`;
            const payload = JSON.stringify({
                name,
                phone,
                address,
                customer_number,
                service_id
            })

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
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button 
                    onClick={openModal} 
                    variant="outline"
                    className="border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-300 
                             transition-all duration-200 flex items-center gap-2 text-sm h-9"
                >
                    <Edit2 className="w-3.5 h-3.5" />
                    Edit
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md bg-white border border-blue-100 rounded-2xl shadow-xl">
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold text-gray-900">
                            Edit Pelanggan
                        </DialogTitle>
                        <DialogDescription className="text-gray-500">
                            Ubah informasi pelanggan {customer.name}
                        </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-4 my-4 max-h-[60vh] overflow-y-auto px-1">
                        {/* Name */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                <UserCircle className="w-4 h-4 text-blue-500" />
                                Nama Lengkap
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-2.5 bg-white border border-blue-200 rounded-xl text-gray-900 
                                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Masukkan nama lengkap"
                                required
                            />
                        </div>

                        {/* Phone */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                <Phone className="w-4 h-4 text-blue-500" />
                                Nomor Telepon
                            </label>
                            <input
                                type="text"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full px-4 py-2.5 bg-white border border-blue-200 rounded-xl text-gray-900 
                                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Masukkan nomor telepon"
                            />
                        </div>

                        {/* Address */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-blue-500" />
                                Alamat
                            </label>
                            <textarea
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                rows={3}
                                className="w-full px-4 py-2.5 bg-white border border-blue-200 rounded-xl text-gray-900 
                                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                placeholder="Masukkan alamat lengkap"
                            />
                        </div>

                        {/* Customer Number */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                <Hash className="w-4 h-4 text-blue-500" />
                                Nomor Pelanggan
                            </label>
                            <input
                                type="text"
                                value={customer_number}
                                onChange={(e) => setCustomerNumber(e.target.value)}
                                className="w-full px-4 py-2.5 bg-white border border-blue-200 rounded-xl text-gray-900 
                                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Masukkan nomor pelanggan"
                                required
                            />
                        </div>

                        {/* Service Selection */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                <Package className="w-4 h-4 text-blue-500" />
                                Pilih Layanan
                            </label>
                            <select
                                className="w-full px-4 py-2.5 bg-white border border-blue-200 rounded-xl text-gray-900 
                                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                value={service_id}
                                onChange={(e) => setServiceId(Number(e.target.value))}
                                required
                            >
                                <option value="">~ Pilih Layanan ~</option>
                                {serviceData.map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.name} - Rp {item.price.toLocaleString()}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <DialogFooter className="gap-2">
                        <DialogClose asChild>
                            <Button 
                                variant="outline"
                                className="border-blue-200 text-gray-700 hover:bg-blue-50 transition-all"
                            >
                                Batal
                            </Button>
                        </DialogClose>
                        <Button 
                            type="submit"
                            disabled={isLoading}
                            className="bg-gradient-to-r from-green-600 to-green-500 text-white px-6 
                                     hover:from-green-700 hover:to-green-600 transition-all
                                     disabled:opacity-50 flex items-center gap-2"
                        >
                            {isLoading ? (
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            ) : (
                                <>
                                    <Save className="w-4 h-4" />
                                    Update
                                </>
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default EditCustomer;