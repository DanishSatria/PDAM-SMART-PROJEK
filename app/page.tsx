import Image from "next/image";
import Link from "next/link";
import {
  Droplet,
  PhoneCall,
  FileText,
  AlertTriangle,
  BarChart3,
  Settings,
  Users,
  CreditCard,
  Facebook,
  Twitter,
  Instagram,
  Mail,
  MapPin,
  ChevronRight,
  Waves,
  Gauge,
  Shield,
  Clock,
  Zap,
  Activity,
  TrendingUp,
  Sparkles
} from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Animated gradient orbs (subtle) */}
      <div className="absolute top-0 -left-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      <div className="absolute top-1/3 left-1/2 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-700" />

      {/* Header - glassmorphism */}
      <header className="relative z-20 sticky top-0 backdrop-blur-xl bg-slate-900/70 border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl shadow-lg shadow-cyan-500/20">
                <Droplet className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white tracking-tight">PDAM<span className="text-cyan-400">Smart</span></h1>
                <p className="text-xs text-slate-400">Layanan Air Digital</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-slate-300 hover:text-white transition text-sm font-medium">Fitur</Link>
              <Link href="#about" className="text-slate-300 hover:text-white transition text-sm font-medium">Tentang</Link>
              <Link href="#contact" className="text-slate-300 hover:text-white transition text-sm font-medium">Kontak</Link>
            </nav>
            <div className="flex items-center gap-3">
              <Link href="/sign-in" className="px-5 py-2 text-sm text-slate-200 hover:text-white transition">Masuk</Link>
              <Link href="/sign-up" className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl text-white text-sm font-medium shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition">Daftar</Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-6 py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Kiri - Teks */}
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-300 text-sm mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Solusi Air Pintar</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
              <span className="text-white">Kelola Air</span><br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Lebih Cerdas
              </span>
            </h1>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Pantau tagihan, laporkan gangguan, dan nikmati layanan PDAM tanpa ribet — semua dalam satu platform modern.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/sign-in" className="group px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl text-white font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/50 transition-all hover:scale-105 flex items-center justify-center gap-2">
                Mulai Sekarang
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </Link>
              <Link href="#features" className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-slate-200 font-semibold hover:bg-white/10 transition hover:scale-105 text-center">
                Pelajari Lebih
              </Link>
            </div>
            {/* Statistik */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10">
              <div>
                <p className="text-3xl font-bold text-white">50K+</p>
                <p className="text-sm text-slate-400">Pelanggan Aktif</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">24/7</p>
                <p className="text-sm text-slate-400">Layanan Darurat</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">98%</p>
                <p className="text-sm text-slate-400">Kepuasan</p>
              </div>
            </div>
          </div>

          {/* Kanan - Floating UI Elements (Dashboard Preview) */}
          <div className="relative flex justify-center">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-3xl rounded-full" />
            <div className="relative grid grid-cols-2 gap-4 w-full max-w-md">
            
            </div>
            {/* Elemen dekoratif melayang */}
            <div className="absolute -top-8 -right-8 w-20 h-20 bg-cyan-500/30 rounded-full blur-xl animate-pulse" />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-blue-500/20 rounded-full blur-xl animate-pulse delay-500" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 container mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">Layanan Unggulan</span>
          <h2 className="text-4xl font-bold text-white mt-2 mb-4">Semua yang Anda Butuhkan</h2>
          <p className="text-slate-400">Nikmati fitur modern untuk pengelolaan air yang lebih praktis</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: CreditCard, title: "Tagihan Online", desc: "Bayar tagihan air kapan saja via berbagai metode", color: "cyan" },
            { icon: AlertTriangle, title: "Lapor Gangguan", desc: "Respon cepat 2x24 jam untuk kebocoran", color: "blue" },
            { icon: BarChart3, title: "Cek Penggunaan", desc: "Pantau pemakaian air real-time", color: "indigo" },
            { icon: FileText, title: "Informasi Layanan", desc: "Update jadwal dan pengumuman resmi", color: "purple" }
          ].map((feat, idx) => (
            <div key={idx} className="group backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all hover:-translate-y-1">
              <div className={`p-3 bg-gradient-to-br from-${feat.color}-500/20 to-${feat.color}-600/20 rounded-xl w-fit mb-4`}>
                <feat.icon className={`w-6 h-6 text-${feat.color}-400`} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feat.title}</h3>
              <p className="text-slate-400 text-sm">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Access Section - App Launcher Style */}
      <section id="about" className="relative z-10 container mx-auto px-6 py-20">
        <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">Akses Cepat Layanan</h2>
            <p className="text-slate-400">Pilih menu yang sesuai dengan kebutuhan Anda</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { href: "/admin/dashboard", icon: Users, label: "Admin Dashboard" },
              { href: "/customer/dashboard", icon: Gauge, label: "Dashboard Saya" },
              { href: "/admin/profile", icon: Settings, label: "Profile Admin" },
              { href: "/admin/services", icon: FileText, label: "Kelola Layanan" }
            ].map((item, idx) => (
              <Link key={idx} href={item.href} className="group flex flex-col items-center gap-3 p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/30 transition-all hover:scale-105">
                <item.icon className="w-8 h-8 text-cyan-400 group-hover:rotate-6 transition-transform" />
                <span className="text-sm font-medium text-slate-200">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="relative z-10 border-t border-white/10 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl">
                  <Droplet className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-white">PDAM Smart</span>
              </div>
              <p className="text-slate-400 text-sm mb-4">Layanan air digital terpercaya untuk masyarakat modern.</p>
              <div className="flex gap-3">
                {[Facebook, Twitter, Instagram].map((Icon, i) => (
                  <Link key={i} href="#" className="p-2 bg-white/5 border border-white/10 rounded-lg text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition">
                    <Icon className="w-4 h-4" />
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Kontak</h3>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-center gap-2"><PhoneCall className="w-4 h-4 text-cyan-400" /> (021) 1234-5678</li>
                <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-cyan-400" /> info@pdamsmart.com</li>
                <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-cyan-400" /> Jl. Air Bersih No. 123, Jakarta</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Layanan</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/admin/services" className="text-slate-400 hover:text-cyan-400 transition">Layanan Admin</Link></li>
                <li><Link href="/customer/dashboard" className="text-slate-400 hover:text-cyan-400 transition">Dashboard Pelanggan</Link></li>
                <li><Link href="/sign-up" className="text-slate-400 hover:text-cyan-400 transition">Registrasi</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Jam Operasional</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li className="flex justify-between"><span>Senin - Jumat</span><span className="text-white">08:00 - 20:00</span></li>
                <li className="flex justify-between"><span>Sabtu</span><span className="text-white">08:00 - 16:00</span></li>
                <li className="flex justify-between"><span>Minggu</span><span className="text-white">Tutup</span></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 mt-10 pt-8 text-center text-sm text-slate-500">
            &copy; {new Date().getFullYear()} PDAM Smart Service. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}