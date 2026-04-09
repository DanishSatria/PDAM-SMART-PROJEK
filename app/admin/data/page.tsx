import { Admin } from "@/app/types";
import { getCookies } from "@/lib/server-cookie";
import AddAdmin from "./add";
import EditAdmin from "./edit";
import DeleteAdmin from "./delete";
import ResetPasswordAdmin from "./reset-password";
import Search from "@/components/search";
import Pagination from "@/components/pagination";
import { Users, UserCog } from "lucide-react";

type ResultData = {
    success: boolean,
    data: Admin[],
    message: string,
    count: number,
}

async function getAdmins(page: number, quantity: number, search: string): Promise<ResultData> {
    try {
        const token = await getCookies('accessToken');
        const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/admins?page=${page}&quantity=${quantity}&search=${search}`;
        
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
            return {
                success: false,
                data: [],
                message: responseData.message,
                count: 0,
            };
        }

        return {
            success: responseData.success,
            data: responseData.data,
            message: responseData.message,
            count: responseData.count,
        };
    } catch (error) {
        console.log(error);
        return {
            success: false,
            data: [],
            message: "Failed to fetch admins",
            count: 0,
        };
    }
}

type Props = {
    searchParams: Promise<{
        page?: number,
        quantity?: number,
        search?: string,
    }>
}

export default async function AdminDataPage(prop: Props) {
    const page = (await prop.searchParams)?.page || 1;
    const quantity = (await prop.searchParams)?.quantity || 5;
    const search = (await prop.searchParams)?.search || "";
    const { count: counts, data: admins } = await getAdmins(Number(page), Number(quantity), search);

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <div className="border-b border-blue-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
                <div className="px-8 py-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-400 rounded-xl shadow-md shadow-blue-200">
                            <Users className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Admin Data</h1>
                            <p className="text-sm text-gray-500 mt-1">Manage admin data and permissions</p>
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
                            <Search search={search} placeholder="Search by name, username, or phone..." />
                        </div>
                        <AddAdmin />
                    </div>
                </div>

                {/* Table Section */}
                <div className="bg-white border border-blue-100 rounded-2xl overflow-hidden">
                    {admins.length === 0 ? (
                        <div className="p-12 text-center">
                            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <UserCog className="w-8 h-8 text-blue-400" />
                            </div>
                            <p className="text-gray-500">No admin data available</p>
                        </div>
                    ) : (
                        <>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-blue-50/50 border-b border-blue-100">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">No</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Phone</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Username</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-blue-100">
                                        {admins.map((admin, index) => (
                                            <tr key={admin.id} className="hover:bg-blue-50/30 transition-colors">
                                                <td className="px-6 py-4 text-sm text-gray-500">
                                                    {(Number(page) - 1) * Number(quantity) + index + 1}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-400 rounded-lg flex items-center justify-center">
                                                            <UserCog className="w-4 h-4 text-white" />
                                                        </div>
                                                        <span className="font-medium text-gray-900">{admin.name}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">{admin.phone || "-"}</td>
                                                <td className="px-6 py-4 text-sm text-gray-600">{admin.user.username}</td>
                                                <td className="px-6 py-4">
                                                    <div className="flex gap-2">
                                                        <EditAdmin admin={admin} />
                                                        <ResetPasswordAdmin adminId={admin.id} adminName={admin.name} />
                                                        <DeleteAdmin adminId={admin.id} adminName={admin.name} />
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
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
    );
}