import { Metadata } from 'next';
import { getCookies } from '@/lib/server-cookie';
import PaymentsClient from './PaymentsClients';

export const metadata: Metadata = {
    title: 'Manajemen Pembayaran - PDAM App',
    description: 'Kelola data pembayaran pelanggan',
};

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

interface PaymentsResponse {
    success: boolean;
    message: string;
    data: Payment[];
    count: number;
}

async function getPayments(page: number, quantity: number, search: string): Promise<PaymentsResponse> {
    try {
        const token = await getCookies('accessToken');
        const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/payments?page=${page}&quantity=${quantity}&search=${search}`;

        const response = await fetch(url, {
            method: 'GET',
            headers: {
                "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                "Authorization": `Bearer ${token}`,
            },
            cache: 'no-store',
        });

        const result = await response.json();
        if (!response.ok) {
            return { success: false, message: result.message, data: [], count: 0 };
        }
        return result;
    } catch (error) {
        console.error(error);
        return { success: false, message: 'Error fetching payments', data: [], count: 0 };
    }
}

type Props = {
    searchParams: Promise<{
        page?: string;
        quantity?: string;
        search?: string;
    }>;
};

export default async function PaymentsPage({ searchParams }: Props) {
    const params = await searchParams;
    const page = Number(params?.page) || 1;
    const quantity = Number(params?.quantity) || 10;
    const search = params?.search || '';

    const { data: payments, count } = await getPayments(page, quantity, search);

    return (
        <PaymentsClient
            initialPayments={payments}
            totalCount={count}
            currentPage={page}
            pageSize={quantity}
            search={search}
        />
    );
}