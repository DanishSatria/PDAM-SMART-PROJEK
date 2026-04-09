import { Services } from "@/app/types";
import { getCookies } from "@/lib/server-cookie";
import AddService from "./add";
import Search from "@/components/search";
import Pagination from "@/components/pagination";
import EditService from "./edit";
import DeleteService from "./delete";
import { Package, Droplet, TrendingUp, DollarSign, Activity } from "lucide-react";

type ResultData = {
    success: boolean,
    data: Services[],
    message: string,
    count: number,
}

async function getServices(page: number, quantity: number, search: string): Promise<ResultData> {
    try {
        const token = await getCookies('accessToken');
        const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/services?page=${page}&quantity=${quantity}&search=${search}`;
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                "Authorization": `Bearer ${token}`,
            },
            cache: "no-store",
        });
        const responseData: ResultData = await response.json();
        if (!response.ok) {
            return { success: false, data: [], message: responseData.message, count: 0 }
        }
        return {
            success: responseData.success,
            data: responseData.data,
            message: responseData.message,
            count: responseData.count,
        }
    } catch (error) {
        return { success: false, data: [], message: "Failed to fetch services.", count: 0 }
    }
}

type Props = {
    searchParams: Promise<{
        page?: number,
        quantity?: number,
        search?: string,
    }>
}

export default async function ServicesPage(prop: Props) {
    const page = (await prop.searchParams)?.page || 1;
    const quantity = (await prop.searchParams)?.quantity || 5;
    const search = (await prop.searchParams)?.search || "";
    const { count: counts, data: services } = await getServices(Number(page), Number(quantity), search);

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="border-b border-blue-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
                <div className="px-8 py-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-400 rounded-xl shadow-md shadow-blue-200">
                            <Package className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Manajemen Layanan</h1>
                            <p className="text-sm text-gray-500 mt-1">Kelola layanan air PDAM, termasuk harga dan batas pemakaian</p>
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
                            <Search search={search} placeholder="Cari layanan..." />
                        </div>
                        <AddService />
                    </div>
                </div>

                {/* Services Grid */}
                {services.length == 0 ? (
                    <div className="bg-white border border-blue-100 rounded-2xl p-12 text-center">
                        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Package className="w-8 h-8 text-blue-400" />
                        </div>
                        <p className="text-gray-500">Belum Ada Data Layanan</p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5 mb-6">
                            {services.map((service) => (
                                <div key={service.id} className="bg-white border border-blue-100 rounded-2xl p-5 hover:shadow-lg transition-all">
                                    {/* Header */}
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-400 rounded-xl">
                                                <Droplet className="w-5 h-5 text-white" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-900">{service.name}</h3>
                                                <p className="text-xs text-gray-400">ID: #{service.id}</p>
                                            </div>
                                        </div>
                                        <span className="px-2.5 py-1 bg-green-50 text-green-600 rounded-lg text-xs font-medium">
                                            Aktif
                                        </span>
                                    </div>

                                    {/* Details */}
                                    <div className="grid grid-cols-2 gap-3 mb-4">
                                        <div className="p-3 bg-blue-50/30 rounded-xl">
                                            <div className="flex items-center gap-1.5 text-blue-600 mb-1">
                                                <Activity className="w-3.5 h-3.5" />
                                                <span className="text-xs">Min</span>
                                            </div>
                                            <p className="font-semibold text-gray-900">{service.min_usage} m³</p>
                                        </div>
                                        <div className="p-3 bg-blue-50/30 rounded-xl">
                                            <div className="flex items-center gap-1.5 text-blue-600 mb-1">
                                                <TrendingUp className="w-3.5 h-3.5" />
                                                <span className="text-xs">Max</span>
                                            </div>
                                            <p className="font-semibold text-gray-900">{service.max_usage} m³</p>
                                        </div>
                                    </div>

                                    {/* Price */}
                                    <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-blue-100/50 rounded-xl mb-4">
                                        <div className="flex items-center gap-1.5">
                                            <DollarSign className="w-4 h-4 text-blue-600" />
                                            <span className="text-xs text-gray-600">Harga / m³</span>
                                        </div>
                                        <p className="font-bold text-gray-900">Rp {service.price.toLocaleString()}</p>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-2 justify-end border-t border-blue-100 pt-4">
                                        <EditService selectedData={service} />
                                        <DeleteService selectedData={service} />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination */}
                        {counts > quantity && (
                            <div className="mt-6">
                                <Pagination count={counts} perPage={Number(quantity)} currentPage={Number(page)} />
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    )
}