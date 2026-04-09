export interface User {
    id: number;
    username: string;
    email?: string;
}

export interface Admin {
    id: number;
    name: string;
    phone: string | null;
    user: User;
    createdAt?: string;
    updatedAt?: string;
}

export interface Customer {
    id: number;
    name: string;
    phone: string | null;
    address: string | null;
    customer_number: string;
    service_id: number | null;
    user: User;
    service?: Services;
    createdAt: string;
    updatedAt: string;
}

export interface Services {
    id: number;
    name: string;
    min_usage: number;
    max_usage: number;
    price: number;
    createdAt?: string;
    updatedAt?: string;
}

export interface Bill {
    id: number;
    customer_id: number;
    customer?: {
        id: number;
        name: string;
        customer_number: string;
    };
    measurement_number: string;
    month: number;
    year: number;
    usage_value: number;
    price?: number;
    total_amount?: number;
    status: "paid" | "unpaid" | "overdue";
    payment_date?: string;
    payment_method?: string;
    createdAt?: string;
    updatedAt?: string;
}