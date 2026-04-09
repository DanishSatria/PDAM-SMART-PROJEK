"use client";

import { useState } from "react";
import { Droplet, User, UserCircle, Phone, ArrowRight, Eye, EyeOff, Lock } from "lucide-react";
import Link from "next/link";

export default function SignUpPage() {
    const [username, setUsername] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    async function handleSignUp(e: React.FormEvent) {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert("Password tidak cocok");
            return;
        }
        setIsLoading(true);
        try {
            const request = JSON.stringify({ username, password, name, phone });
            const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/auth`;
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "app-key": `${process.env.NEXT_PUBLIC_APP_KEY}`,
                },
                body: request,
            });
            if (!response.ok) {
                alert("Register failed");
                return;
            }
            const responseData = await response.json();
            alert(responseData.message);
            window.location.href = '/sign-in';
        } catch (error) {
            console.error("Error during sign up:", error);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
            {/* Background orbs */}
            <div className="absolute top-0 -left-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 -right-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000" />

            {/* Header */}
            <header className="relative z-10 container mx-auto px-6 py-8">
                <Link href="/" className="inline-flex items-center gap-3 group">
                    <div className="p-2 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition">
                        <Droplet className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold text-white">
                        PDAM<span className="text-cyan-400">Smart</span>
                    </span>
                </Link>
            </header>

            {/* Form Card */}
            <div className="relative z-10 container mx-auto px-6 py-8">
                <div className="max-w-md mx-auto">
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold text-white mb-2">Buat Akun Baru</h1>
                            <p className="text-slate-300">Daftar untuk menikmati layanan PDAM Smart Service</p>
                        </div>

                        <form className="space-y-5" onSubmit={handleSignUp}>
                            {/* Username */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                                    <User className="w-4 h-4 text-cyan-400" />
                                    Username
                                </label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white 
                                             placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                    placeholder="Masukkan username"
                                    required
                                />
                            </div>

                            {/* Full Name */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                                    <UserCircle className="w-4 h-4 text-cyan-400" />
                                    Nama Lengkap
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white 
                                             placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                    placeholder="Masukkan nama lengkap"
                                    required
                                />
                            </div>

                            {/* Password */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                                    <Lock className="w-4 h-4 text-cyan-400" />
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white 
                                                 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 pr-12"
                                        placeholder="Minimal 6 karakter"
                                        minLength={6}
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-400"
                                    >
                                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                            </div>

                            {/* Confirm Password */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                                    <Lock className="w-4 h-4 text-cyan-400" />
                                    Konfirmasi Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white 
                                                 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 pr-12"
                                        placeholder="Ulangi password"
                                        minLength={6}
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-400"
                                    >
                                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                                    <Phone className="w-4 h-4 text-cyan-400" />
                                    Nomor Telepon
                                </label>
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white 
                                             placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                    placeholder="Masukkan nomor telepon"
                                    required
                                />
                            </div>

                            {/* Terms */}
                            <div className="flex items-start gap-2">
                                <input type="checkbox" id="terms" className="mt-1 accent-cyan-500" required />
                                <label htmlFor="terms" className="text-xs text-slate-300">
                                    Saya menyetujui{' '}
                                    <Link href="#" className="text-cyan-400 hover:underline">Syarat dan Ketentuan</Link>{' '}
                                    serta{' '}
                                    <Link href="#" className="text-cyan-400 hover:underline">Kebijakan Privasi</Link>
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 px-4 rounded-xl 
                                         font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 
                                         shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 disabled:opacity-50
                                         flex items-center justify-center gap-2 mt-6"
                            >
                                {isLoading ? (
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                ) : (
                                    <>Daftar <ArrowRight className="w-5 h-5" /></>
                                )}
                            </button>

                            <p className="text-center text-slate-300">
                                Sudah punya akun?{' '}
                                <Link href="/sign-in" className="text-cyan-400 font-semibold hover:text-cyan-300 transition">
                                    Masuk Sekarang
                                </Link>
                            </p>
                        </form>
                    </div>

                    <div className="text-center mt-6">
                        <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition text-sm">
                            <ArrowRight className="w-4 h-4 rotate-180" />
                            Kembali ke Beranda
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}