'use client';

import { useState } from 'react';
import { Eye } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

interface Payment {
    id: number;
    customer_id: number;
    bill_id: number;
    amount: number;
    payment_date: string;
    status: string;
    payment_method: string;
    customer_name?: string;
    customer_number?: string;
    proof_url?: string;
    notes?: string;
}

export default function ViewPayment({ payment }: { payment: Payment }) {
    const [open, setOpen] = useState(false);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
    };

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition" title="Detail">
                    <Eye className="w-5 h-5" />
                </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Detail Pembayaran #{payment.id}</DialogTitle>
                </DialogHeader>
                <div className="space-y-3 text-sm">
                    <div className="grid grid-cols-2 gap-2">
                        <div className="text-gray-500">Pelanggan</div>
                        <div className="font-medium">{payment.customer_name || `ID: ${payment.customer_id}`}</div>

                        <div className="text-gray-500">Tagihan ID</div>
                        <div className="font-medium">{payment.bill_id}</div>

                        <div className="text-gray-500">Jumlah</div>
                        <div className="font-medium text-green-600">{formatCurrency(payment.amount)}</div>

                        <div className="text-gray-500">Tanggal Bayar</div>
                        <div>{formatDate(payment.payment_date)}</div>

                        <div className="text-gray-500">Metode</div>
                        <div>{payment.payment_method || '-'}</div>

                        <div className="text-gray-500">Status</div>
                        <div>
                            <span className={`inline-flex px-2 py-0.5 rounded-full text-xs ${
                                payment.status === 'verified' ? 'bg-green-100 text-green-800' :
                                payment.status === 'failed' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                            }`}>
                                {payment.status}
                            </span>
                        </div>
                    </div>
                    {payment.notes && (
                        <div>
                            <div className="text-gray-500">Catatan</div>
                            <div className="mt-1 p-2 bg-gray-50 rounded text-gray-700">{payment.notes}</div>
                        </div>
                    )}
                    {payment.proof_url && (
                        <div>
                            <div className="text-gray-500">Bukti Pembayaran</div>
                            <a href={payment.proof_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Lihat Bukti</a>
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}