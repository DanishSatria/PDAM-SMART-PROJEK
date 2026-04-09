'use client';

import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { getCookie } from '@/lib/client-cookies';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

export default function DeletePayment({ paymentId, paymentName, onRefresh }: { paymentId: number; paymentName: string; onRefresh: () => void }) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleDelete = async () => {
        setLoading(true);
        try {
            const token = getCookie('accessToken');
            const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_API_URL}/payments/${paymentId}`, {
                method: 'DELETE',
                headers: {
                    "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                    "Authorization": `Bearer ${token}`,
                },
            });
            const result = await response.json();
            if (result.success) {
                toast.success('Pembayaran berhasil dihapus');
                setOpen(false);
                onRefresh();
            } else {
                toast.warning(result.message || 'Gagal menghapus');
            }
        } catch (error) {
            toast.error('Terjadi kesalahan');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <button className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition" title="Hapus">
                    <Trash2 className="w-5 h-5" />
                </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Hapus Pembayaran</DialogTitle>
                </DialogHeader>
                <p>Yakin ingin menghapus pembayaran dari <strong>{paymentName}</strong>?</p>
                <DialogFooter className="mt-4">
                    <Button variant="outline" onClick={() => setOpen(false)}>Batal</Button>
                    <Button variant="destructive" onClick={handleDelete} disabled={loading}>
                        {loading ? 'Menghapus...' : 'Hapus'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}