"use client";

import { useState } from "react";
import { Admin } from "@/app/types";
import { UserCircle, Mail, Phone, MapPin, Calendar, Edit2, Save, X } from "lucide-react";

type Props = {
    admin: Admin;
};

export default function AdminProfileForm({ admin }: Props) {
    const [isEdit, setIsEdit] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [profile, setProfile] = useState({
        name: admin.name,
        username: admin.user.username,
        phone: admin.phone,
    });

    const handleSave = async () => {
        setIsLoading(true);
        try {
            // Implementasi API call untuk update profile
            console.log("submit", profile);
            setTimeout(() => {
                setIsEdit(false);
                setIsLoading(false);
            }, 1000);
        } catch (error) {
            console.error(error);
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        setProfile({
            name: admin.name,
            username: admin.user.username,
            phone: admin.phone,
        });
        setIsEdit(false);
    };

    return (
        <div className="glass-card rounded-2xl p-8">
            {/* Profile Header with Avatar */}
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8 pb-6 border-b border-blue-100">
                <div className="relative">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center">
                        <UserCircle className="w-12 h-12 text-white" />
                    </div>
                    {isEdit && (
                        <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-300">
                            <Edit2 className="w-4 h-4" />
                        </button>
                    )}
                </div>
                <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-800">{profile.name}</h2>
                    <p className="text-gray-600">@{profile.username}</p>
                </div>
                {!isEdit ? (
                    <button
                        onClick={() => setIsEdit(true)}
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl 
                                 hover:from-blue-700 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                    >
                        <Edit2 className="w-4 h-4" />
                        Edit Profile
                    </button>
                ) : (
                    <div className="flex gap-3">
                        <button
                            onClick={handleCancel}
                            className="flex items-center gap-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-xl 
                                     hover:bg-gray-300 transition-all duration-300"
                        >
                            <X className="w-4 h-4" />
                            Batal
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={isLoading}
                            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-500 text-white rounded-xl 
                                     hover:from-green-700 hover:to-green-600 transition-all duration-300 transform hover:scale-105 
                                     hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    <Save className="w-4 h-4" />
                                    Simpan
                                </>
                            )}
                        </button>
                    </div>
                )}
            </div>

            {/* Profile Information */}
            <div className="space-y-6">
                {/* Name Field */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                        <UserCircle className="w-4 h-4 text-blue-600" />
                        Nama Lengkap
                    </label>
                    {isEdit ? (
                        <input
                            type="text"
                            value={profile.name}
                            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                            className="w-full p-3 bg-white/50 border border-blue-200 rounded-xl text-gray-900 
                                     focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
                                     transition-all duration-300"
                            placeholder="Masukkan nama lengkap"
                        />
                    ) : (
                        <div className="p-3 bg-blue-50/50 rounded-xl text-gray-800">
                            {profile.name}
                        </div>
                    )}
                </div>

                {/* Username Field */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                        <Mail className="w-4 h-4 text-blue-600" />
                        Username
                    </label>
                    {isEdit ? (
                        <input
                            type="text"
                            value={profile.username}
                            onChange={(e) => setProfile({ ...profile, username: e.target.value })}
                            className="w-full p-3 bg-white/50 border border-blue-200 rounded-xl text-gray-900 
                                     focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
                                     transition-all duration-300"
                            placeholder="Masukkan username"
                        />
                    ) : (
                        <div className="p-3 bg-blue-50/50 rounded-xl text-gray-800">
                            @{profile.username}
                        </div>
                    )}
                </div>

                {/* Phone Field */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                        <Phone className="w-4 h-4 text-blue-600" />
                        Nomor Telepon
                    </label>
                    {isEdit ? (
                        <input
                            type="tel"
                            value={profile.phone}
                            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                            className="w-full p-3 bg-white/50 border border-blue-200 rounded-xl text-gray-900 
                                     focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
                                     transition-all duration-300"
                            placeholder="Masukkan nomor telepon"
                        />
                    ) : (
                        <div className="p-3 bg-blue-50/50 rounded-xl text-gray-800">
                            {profile.phone || "-"}
                        </div>
                    )}
                </div>

                {/* Additional Info (Read-only) */}
                <div className="mt-8 pt-6 border-t border-blue-100">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Informasi Tambahan</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center gap-3 p-3 bg-blue-50/30 rounded-xl">
                            <Calendar className="w-5 h-5 text-blue-500" />
                            <div>
                                <p className="text-xs text-gray-500">Bergabung Sejak</p>
                                <p className="text-sm font-medium text-gray-700">1 Januari 2024</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-blue-50/30 rounded-xl">
                            <MapPin className="w-5 h-5 text-blue-500" />
                            <div>
                                <p className="text-xs text-gray-500">Lokasi</p>
                                <p className="text-sm font-medium text-gray-700">Jakarta, Indonesia</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}