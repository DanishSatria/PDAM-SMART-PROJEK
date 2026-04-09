import { Customer, Services } from "@/app/types";
import { getCookies } from "@/lib/server-cookie";
import AddCustomer from "./add";
import EditCustomer from "./edit";
import DeleteCustomer from "./delete";
import ResetPasswordCustomer from "./reset-password";
import Search from "@/components/search";
import Pagination from "@/components/pagination";
import { Droplet, Phone, MapPin, Hash, Package, Users } from "lucide-react";

type ResultData = {
    success: boolean,
    data: Customer[],
    message: string,
    count: number,
}

type ServiceData = {
    success: boolean,
    data: Services[],
    message: string,
    count: number,
}

async function getCustomers(page: number, quantity: number, search: string): Promise<ResultData> {
    try {
        const token = await getCookies('accessToken');
        const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/customers?page=${page}&quantity=${quantity}&search=${search}`;
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                "Authorization": `Bearer  ${token}`,
            },
            cache: "no-store",
        });
        const responseData: ResultData = await response.json();
        if (!response.ok) {
            return { success: false, data: [], message: responseData.message, count: 0 };
        }
        return {
            success: responseData.success,
            data: responseData.data,
            message: responseData.message,
            count: responseData.count,
        }
    } catch (error) {
        return { success: false, data: [], message: "Failed to fetch customers", count: 0 }
    }
}

async function getServices(): Promise<Services[]> {
    try {
        const token = await getCookies('accessToken');
        const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/services?quantity=100`;
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                "Authorization": `Bearer  ${token}`,
            },
            cache: "no-store",
        });
        const responseData: ServiceData = await response.json();
        if (!response.ok) return [];
        return responseData.data;
    } catch (error) {
        return [];
    }
}

type Props = {
    searchParams: Promise<{
        page?: number,
        quantity?: number,
        search?: string,
    }>
}

export default async function CustomersPage(prop: Props) {
    const page = (await prop.searchParams)?.page || 1;
    const quantity = (await prop.searchParams)?.quantity || 5;
    const search = (await prop.searchParams)?.search || "";
    const { count: counts, data: customers } = await getCustomers(Number(page), Number(quantity), search);
    const services = await getServices();

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="border-b border-blue-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
                <div className="px-8 py-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-linear-to-br from-blue-500 to-blue-400 rounded-xl shadow-md shadow-blue-200">
                            <Users className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Data Pelanggan</h1>
                            <p className="text-sm text-gray-500 mt-1">Kelola data pelanggan PDAM Anda</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="p-8">
                {/* Search and Add Section */}
                <div className="bg-white border border-blue-100 rounded-2xl p-5 mb-6">
                    <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                        <div className="w-full sm:w-96">
                            <Search search={search} placeholder="Cari pelanggan..." />
                        </div>
                        <AddCustomer serviceData={services} />
                    </div>
                </div>

                {/* Customers List */}
                <div className="bg-white border border-blue-100 rounded-2xl overflow-hidden">
                    {customers.length == 0 ? (
                        <div className="p-12 text-center">
                            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Users className="w-8 h-8 text-blue-400" />
                            </div>
                            <p className="text-gray-500">Belum Ada Data Pelanggan</p>
                        </div>
                    ) : (
                        <>
                            <div className="divide-y divide-blue-100">
                                {customers.map((customer) => (
                                    <div key={customer.id} className="p-6 hover:bg-blue-50/30 transition-colors">
                                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                                            {/* Customer Info */}
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-3">
                                                    <div className="w-8 h-8 bg-linear-to-br from-blue-500 to-blue-400 rounded-lg flex items-center justify-center">
                                                        <Droplet className="w-4 h-4 text-white" />
                                                    </div>
                                                    <h3 className="font-semibold text-gray-900">{customer.name}</h3>
                                                </div>
                                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                                                    <div className="flex items-center gap-2 text-gray-500">
                                                        <Hash className="w-4 h-4 text-blue-400" />
                                                        <span className="truncate">{customer.customer_number}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-gray-500">
                                                        <Phone className="w-4 h-4 text-blue-400" />
                                                        <span>{customer.phone || "-"}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-gray-500">
                                                        <MapPin className="w-4 h-4 text-blue-400" />
                                                        <span className="truncate">{customer.address || "-"}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-gray-500">
                                                        <Package className="w-4 h-4 text-blue-400" />
                                                        <span>{customer.service?.name || "-"}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            {/* Action Buttons */}
                                            <div className="flex gap-2">
                                                <EditCustomer customer={customer} serviceData={services} />
                                                <ResetPasswordCustomer customerId={customer.id} customerName={customer.name} />
                                                <DeleteCustomer customerId={customer.id} customerName={customer.name} />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination */}
                            {counts > quantity && (
                                <div className="p-4 border-t border-blue-100">
                                    <Pagination count={counts} perPage={Number(quantity)} currentPage={Number(page)} />
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}