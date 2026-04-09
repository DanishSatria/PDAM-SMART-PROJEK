'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getCookie } from '@/lib/client-cookies';
import { toast } from 'sonner';
import { 
    Search, 
    ChevronLeft, 
    ChevronRight, 
    CheckCircle, 
    XCircle, 
    Clock,
    Eye,
    Trash2
} from 'lucide-react';
import ViewPayment from './view';
import DeletePayment from './delete';

interface Payment {
    id: number;
    customer_id: number;
    bill_id: number;
    amount: number;
    payment_date: string;
    status: 'pending' | 'verified' | 'failed';
    payment_method: string;
    customer_name?: string;
    customer_number?: string;
    proof_url?: string;
    notes?: string;
}

interface PaymentsClientProps {
    initialPayments: Payment[];
    totalCount: number;
    currentPage: number;
    pageSize: number;
    search: string;
}

export default function PaymentsClient({ initialPayments, totalCount, currentPage, pageSize, search: initialSearch }: PaymentsClientProps) {
    const router = useRouter();
    const [payments, setPayments] = useState(initialPayments);
    const [search, setSearch] = useState(initialSearch);
    const [loading, setLoading] = useState(false);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (search) params.set('search', search);
        params.set('page', '1');
        params.set('quantity', pageSize.toString());
        router.push(`/payments?${params.toString()}`);
        router.refresh();
    };

    const handlePageChange = (page: number) => {
        const params = new URLSearchParams();
        if (search) params.set('search', search);
        params.set('page', page.toString());
        params.set('quantity', pageSize.toString());
        router.push(`/payments?${params.toString()}`);
        router.refresh();
    };

    const handleVerify = async (paymentId: number, newStatus: 'verified' | 'failed') => {
        const confirmMsg = newStatus === 'verified' 
            ? 'Verifikasi pembayaran ini?' 
            : 'Tolak pembayaran ini?';
        if (!confirm(confirmMsg)) return;

        setLoading(true);
        try {
            const token = getCookie('accessToken');
            const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_API_URL}/payments/${paymentId}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                    "Authorization": `Bearer ${token}`,
                },
                body: JSON.stringify({ status: newStatus }),
            });
            const result = await response.json();
            if (result.success) {
                toast.success(`Pembayaran ${newStatus === 'verified' ? 'diverifikasi' : 'ditolak'}`);
                setPayments(prev => prev.map(p => p.id === paymentId ? { ...p, status: newStatus } : p));
                router.refresh();
            } else {
                toast.warning(result.message || 'Gagal mengubah status');
            }
        } catch (error) {
            toast.error('Terjadi kesalahan');
        } finally {
            setLoading(false);
        }
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'verified':
                return <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800"><CheckCircle className="w-3 h-3" /> Diverifikasi</span>;
            case 'failed':
                return <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800"><XCircle className="w-3 h-3" /> Gagal</span>;
            default:
                return <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800"><Clock className="w-3 h-3" /> Pending</span>;
        }
    };

    const totalPages = Math.ceil(totalCount / pageSize);

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="border-b border-blue-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
                <div className="px-8 py-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-gradient-to-br from-green-500 to-green-400 rounded-xl shadow-md shadow-green-200">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm0 0V9" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Pembayaran</h1>
                            <p className="text-sm text-gray-500 mt-1">Kelola verifikasi pembayaran pelanggan</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="p-8">
                {/* Search */}
                <form onSubmit={handleSearch} className="mb-6">
                    <div className="relative w-full sm:w-96">
                        <input
                            type="text"
                            placeholder="Cari pembayaran (nama / nomor pelanggan)..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-blue-200 rounded-xl 
                                     text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    </div>
                </form>

                {/* Table */}
                <div className="bg-white border border-blue-100 rounded-2xl overflow-hidden">
                    {loading && (
                        <div className="p-12 text-center">
                            <div className="inline-block w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    )}
                    {!loading && payments.length === 0 && (
                        <div className="p-12 text-center">
                            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm0 0V9" />
                                </svg>
                            </div>
                            <p className="text-gray-500">Tidak ada data pembayaran</p>
                        </div>
                    )}
                    {!loading && payments.length > 0 && (
                        <>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-blue-50/50 border-b border-blue-100">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">ID</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Pelanggan</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Tagihan #</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Jumlah</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Tanggal Bayar</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Metode</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-blue-100">
                                        {payments.map((payment, idx) => (
                                            <tr key={payment.id} className="hover:bg-blue-50/30 transition-colors">
                                                <td className="px-6 py-4 text-sm text-gray-500">{(currentPage - 1) * pageSize + idx + 1}</td>
                                                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                                    {payment.customer_name || `Pelanggan #${payment.customer_id}`}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">{payment.bill_id}</td>
                                                <td className="px-6 py-4 text-sm font-medium text-gray-900">{formatCurrency(payment.amount)}</td>
                                                <td className="px-6 py-4 text-sm text-gray-600">{formatDate(payment.payment_date)}</td>
                                                <td className="px-6 py-4 text-sm text-gray-600">{payment.payment_method || '-'}</td>
                                                <td className="px-6 py-4">{getStatusBadge(payment.status)}</td>
                                                <td className="px-6 py-4">
                                                    <div className="flex gap-2">
                                                        <ViewPayment payment={payment} />
                                                        {payment.status === 'pending' && (
                                                            <>
                                                                <button
                                                                    onClick={() => handleVerify(payment.id, 'verified')}
                                                                    className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition"
                                                                    title="Verifikasi"
                                                                >
                                                                    <CheckCircle className="w-5 h-5" />
                                                                </button>
                                                                <button
                                                                    onClick={() => handleVerify(payment.id, 'failed')}
                                                                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition"
                                                                    title="Tolak"
                                                                >
                                                                    <XCircle className="w-5 h-5" />
                                                                </button>
                                                            </>
                                                        )}
                                                        <DeletePayment paymentId={payment.id} paymentName={payment.customer_name || `ID ${payment.customer_id}`} onRefresh={() => router.refresh()} />
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="p-4 border-t border-blue-100 flex items-center justify-between">
                                    <p className="text-sm text-gray-500">Total {totalCount} data</p>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => handlePageChange(currentPage - 1)}
                                            disabled={currentPage === 1}
                                            className="p-2 rounded-lg border border-blue-200 text-blue-600 hover:bg-blue-50 disabled:opacity-50"
                                        >
                                            <ChevronLeft className="w-4 h-4" />
                                        </button>
                                        <span className="px-3 py-1 text-sm text-gray-600">{currentPage} / {totalPages}</span>
                                        <button
                                            onClick={() => handlePageChange(currentPage + 1)}
                                            disabled={currentPage === totalPages}
                                            className="p-2 rounded-lg border border-blue-200 text-blue-600 hover:bg-blue-50 disabled:opacity-50"
                                        >
                                            <ChevronRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}