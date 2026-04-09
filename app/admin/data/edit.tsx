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
import { UserCircle, Phone, Edit2, Save } from "lucide-react";

const EditAdmin = ({ admin }: { admin: Admin }) => {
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
        try {
            e.preventDefault()
            setIsLoading(true)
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
                             transition-all duration-200 flex items-center gap-1.5 text-xs h-8 px-3"
                >
                    <Edit2 className="w-3.5 h-3.5" />
                    Edit
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md bg-white border border-blue-100 rounded-2xl shadow-xl">
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold text-gray-900">
                            Edit Admin
                        </DialogTitle>
                        <DialogDescription className="text-gray-500">
                            Edit information for {admin.name}
                        </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-4 my-4">
                        {/* Name */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                <UserCircle className="w-4 h-4 text-blue-500" />
                                Full Name
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-2.5 bg-white border border-blue-200 rounded-xl text-gray-900 
                                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Enter full name"
                                required
                            />
                        </div>

                        {/* Phone */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                <Phone className="w-4 h-4 text-blue-500" />
                                Phone Number
                            </label>
                            <input
                                type="text"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full px-4 py-2.5 bg-white border border-blue-200 rounded-xl text-gray-900 
                                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Enter phone number"
                            />
                        </div>
                    </div>

                    <DialogFooter className="gap-2">
                        <DialogClose asChild>
                            <Button 
                                variant="outline"
                                className="border-blue-200 text-gray-700 hover:bg-blue-50 transition-all"
                            >
                                Cancel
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

export default EditAdmin;