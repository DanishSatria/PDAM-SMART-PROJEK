import { getCookies } from "@/lib/server-cookie";
import { 
  Droplet, 
  Users, 
  CreditCard, 
  AlertTriangle,
  TrendingUp,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Sparkles
} from "lucide-react";
import Link from "next/link";

// Mock data (nanti ganti dengan API)
async function getDashboardStats() {
  try {
    const token = await getCookies('accessToken');
    // TODO: panggil API real
    return {
      totalCustomers: 2543,
      activeServices: 8,
      monthlyRevenue: 425800000,
      pendingReports: 12,
      revenueGrowth: 8.2,
      customerGrowth: 5.3,
    };
  } catch (error) {
    return null;
  }
}

async function getRecentActivities() {
  return [
    { id: 1, description: "Pembayaran tagihan an. Budi Santoso", time: "5 menit lalu", amount: "Rp 125.000", status: "success" },
    { id: 2, description: "Laporan gangguan baru dari Jl. Merdeka", time: "15 menit lalu", amount: null, status: "warning" },
    { id: 3, description: "Pelanggan baru mendaftar: Siti Aminah", time: "1 jam lalu", amount: null, status: "info" },
  ];
}

async function getUsageStats() {
  // data untuk grafik (minggu ini)
  return [65, 45, 75, 55, 85, 70, 60];
}

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();
  const activities = await getRecentActivities();
  const usageData = await getUsageStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header dengan glassmorphism */}
      <div className="sticky top-0 z-10 backdrop-blur-xl bg-slate-900/70 border-b border-white/10">
        <div className="px-8 py-6">
          <h1 className="text-2xl font-bold text-white tracking-tight">Dashboard Admin</h1>
          <p className="text-sm text-slate-400 mt-1">Selamat datang kembali! Berikut ringkasan data PDAM Anda.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-8">
        {/* Stats Cards - dark glassmorphism */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Customers */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-500/30 transition-all hover:shadow-lg hover:shadow-cyan-500/10">
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 bg-cyan-500/10 rounded-xl">
                <Users className="w-6 h-6 text-cyan-400" />
              </div>
              <span className="flex items-center gap-1 text-sm font-medium text-green-400 bg-green-500/10 px-2 py-1 rounded-full">
                <ArrowUpRight className="w-3 h-3" />
                +{stats?.customerGrowth}%
              </span>
            </div>
            <h3 className="text-sm font-medium text-slate-400 mb-1">Total Pelanggan</h3>
            <p className="text-3xl font-bold text-white">{stats?.totalCustomers.toLocaleString()}</p>
          </div>

          {/* Active Services */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-500/30 transition-all">
            <div className="p-3 bg-blue-500/10 rounded-xl w-fit mb-3">
              <Droplet className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-sm font-medium text-slate-400 mb-1">Layanan Aktif</h3>
            <p className="text-3xl font-bold text-white">{stats?.activeServices}</p>
          </div>

          {/* Monthly Revenue */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-500/30 transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 bg-emerald-500/10 rounded-xl">
                <CreditCard className="w-6 h-6 text-emerald-400" />
              </div>
              <span className="flex items-center gap-1 text-sm font-medium text-green-400 bg-green-500/10 px-2 py-1 rounded-full">
                <ArrowUpRight className="w-3 h-3" />
                +{stats?.revenueGrowth}%
              </span>
            </div>
            <h3 className="text-sm font-medium text-slate-400 mb-1">Pendapatan Bulan Ini</h3>
            <p className="text-3xl font-bold text-white">Rp {(stats?.monthlyRevenue / 1_000_000).toFixed(1)}Jt</p>
          </div>

          {/* Pending Reports */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-500/30 transition-all">
            <div className="p-3 bg-amber-500/10 rounded-xl w-fit mb-3">
              <AlertTriangle className="w-6 h-6 text-amber-400" />
            </div>
            <h3 className="text-sm font-medium text-slate-400 mb-1">Laporan Gangguan</h3>
            <p className="text-3xl font-bold text-white">{stats?.pendingReports}</p>
            <p className="text-xs text-amber-400/80 mt-2">Menunggu diproses</p>
          </div>
        </div>

        {/* Charts and Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Usage Chart */}
          <div className="lg:col-span-2 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-semibold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-cyan-400" />
                Grafik Penggunaan Air
              </h2>
              <select className="text-sm bg-slate-800 border border-white/10 rounded-lg px-3 py-1.5 text-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500">
                <option>Minggu Ini</option>
                <option>Bulan Ini</option>
                <option>Tahun Ini</option>
              </select>
            </div>
            <div className="h-64 flex items-end justify-between gap-2">
              {usageData.map((value, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                  <div 
                    className="w-full bg-gradient-to-t from-cyan-500 to-blue-500 rounded-t-lg hover:from-cyan-400 transition-all"
                    style={{ height: `${value}%` }}
                  ></div>
                  <span className="text-xs text-slate-400">
                    {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'][idx]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
            <h2 className="font-semibold text-white flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-cyan-400" />
              Aktivitas Terbaru
            </h2>
            <div className="space-y-4">
              {activities.map((act) => (
                <div key={act.id} className="flex items-start gap-3 p-3 hover:bg-white/5 rounded-xl transition-colors">
                  <div className={`w-2 h-2 mt-2 rounded-full ${
                    act.status === 'success' ? 'bg-green-500' :
                    act.status === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm text-slate-300">{act.description}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-xs text-slate-500">{act.time}</p>
                      {act.amount && <span className="text-xs font-medium text-green-400">{act.amount}</span>}
                    </div>
                  </div>
                  <button className="text-slate-500 hover:text-slate-300">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 text-sm text-cyan-400 hover:text-cyan-300 font-medium text-center transition">
              Lihat Semua Aktivitas
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
          <h2 className="font-semibold text-white mb-4">Aksi Cepat</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { href: "/admin/customers/add", icon: Users, label: "Tambah Pelanggan", color: "cyan" },
              { href: "/admin/services/add", icon: Droplet, label: "Tambah Layanan", color: "blue" },
              { href: "/admin/reports", icon: AlertTriangle, label: "Laporan Gangguan", color: "amber" },
              { href: "/admin/billing", icon: CreditCard, label: "Tagihan Bulanan", color: "emerald" }
            ].map((item, idx) => (
              <Link key={idx} href={item.href} 
                    className="flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-white/10 transition-all group">
                <div className={`p-3 bg-${item.color}-500/10 rounded-xl group-hover:scale-110 transition-transform`}>
                  <item.icon className={`w-5 h-5 text-${item.color}-400`} />
                </div>
                <span className="text-sm font-medium text-slate-300 group-hover:text-white">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}