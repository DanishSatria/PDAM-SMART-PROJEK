import { Admin } from "@/app/types";
import { getCookies } from "@/lib/server-cookie";
import EditAdminProfile from "./edit";
import { User, Mail, Phone, Calendar, MapPin } from "lucide-react";

type ResultData = {
    success: boolean,
    message: string,
    data: Admin,
}

async function getAdminProfile(): Promise<Admin | null> {
    try {
        const token = await getCookies('accessToken');
        const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/admins/me`
        const response = await fetch(url, {
            method: `GET`,
            headers: {
                "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                "Authorization": `Bearer ${token}`,
            },
            cache: "no-store"
        })
        const responseData: ResultData = await response.json()
        if (!response.ok) return null
        return responseData.data
    } catch (error) {
        return null
    }
}

export default async function AdminProfilePage() {
    const adminData = await getAdminProfile()
    
    if (adminData == null) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
                        <User className="w-8 h-8 text-slate-400" />
                    </div>
                    <p className="text-slate-400">Data admin tidak ditemukan</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
            {/* Header */}
            <div className="sticky top-0 z-10 backdrop-blur-xl bg-slate-900/70 border-b border-white/10">
                <div className="px-8 py-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl shadow-lg shadow-cyan-500/20">
                            <User className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white">Profile Admin</h1>
                            <p className="text-sm text-slate-400 mt-1">Kelola informasi profile Anda</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="p-8">
                <div className="max-w-3xl mx-auto">
                    {/* Profile Card */}
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                        {/* Cover Photo */}
                        <div className="h-32 bg-gradient-to-r from-cyan-600 to-blue-600 relative">
                            <div className="absolute -bottom-12 left-8">
                                <div className="w-24 h-24 bg-slate-900 rounded-2xl shadow-xl flex items-center justify-center border-2 border-white/20">
                                    <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center">
                                        <User className="w-10 h-10 text-white" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Profile Info */}
                        <div className="pt-16 px-8 pb-8">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-white">{adminData.name}</h2>
                                    <p className="text-slate-400">@{adminData.user.username}</p>
                                </div>
                                <EditAdminProfile admin={adminData} />
                            </div>

                            {/* Info Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div className="flex items-center gap-2 text-cyan-400 mb-2">
                                        <User className="w-4 h-4" />
                                        <span className="text-xs font-semibold uppercase tracking-wider">Nama Lengkap</span>
                                    </div>
                                    <p className="text-white font-medium">{adminData.name}</p>
                                </div>

                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div className="flex items-center gap-2 text-cyan-400 mb-2">
                                        <Mail className="w-4 h-4" />
                                        <span className="text-xs font-semibold uppercase tracking-wider">Username</span>
                                    </div>
                                    <p className="text-white font-medium">{adminData.user.username}</p>
                                </div>

                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div className="flex items-center gap-2 text-cyan-400 mb-2">
                                        <Phone className="w-4 h-4" />
                                        <span className="text-xs font-semibold uppercase tracking-wider">Nomor Telepon</span>
                                    </div>
                                    <p className="text-white font-medium">{adminData.phone || "-"}</p>
                                </div>

                                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                                    <div className="flex items-center gap-2 text-cyan-400 mb-2">
                                        <Calendar className="w-4 h-4" />
                                        <span className="text-xs font-semibold uppercase tracking-wider">Bergabung Sejak</span>
                                    </div>
                                    <p className="text-white font-medium">
                                        {adminData.createdAt ? new Date(adminData.createdAt).toLocaleDateString('id-ID', {
                                            day: 'numeric',
                                            month: 'long',
                                            year: 'numeric'
                                        }) : "2024"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}