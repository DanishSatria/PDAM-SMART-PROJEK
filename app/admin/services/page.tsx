import { Services } from "@/app/types";
import { Button } from "@/components/ui/button";
import { getCookies } from "@/lib/server-cookie";
import AddService from "./add";
import { Edit } from "lucide-react";
import DeleteService from "./delete";
import EditService from "./edit";
import Search from "@/components/search";
import Pagination from "@/components/pagination";

type ResultData = {
    success: boolean,
    data: Services[],
    message: string,
    count: number,
}

async function getServices(page: number, quantity: number, search: string)
    : Promise<ResultData> {
    try {
        const token = await getCookies('accessToken');
        const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/services?page=${page}&quantity=${quantity}&search=${search}`;

        const response = await fetch(
            url,
            {
                method: "GET",
                headers: {
                    "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                    "Authorization": `Bearer  ${token}`,
                },
                cache: "no-store",
            });

        const responseData: ResultData =
            await response.json();

        if (!response.ok) {
            console.log(responseData?.message);
            return {
                success: responseData.success,
                data: [],
                message: responseData.message,
                count: 0,
            }
        }

        return {
            success: responseData.success,
            data: responseData.data,
            message: responseData.message,
            count: responseData.count,
        }
    } catch (error) {
        console.log(error);
        return {
            success: false,
            data: [],
            message: "Failed to fetch services.",
            count: 0,
        }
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
    const page = (await prop.searchParams).page || 1
    const quantity = (await prop.searchParams).quantity || 5
    const search = (await prop.searchParams).search || ""
    const { count: counts, data: services } = await getServices(page, quantity, search)

    return (
        <div>
            <h1> Ini Service Page </h1>
            {
                services.length == 0 ? "Data service tidak ada" :
                    <div>
                        <div className="ml-4">
                            <AddService />
                        </div>
                        <div className="flex items-center w-full max-w-md grow">
                            <Search search={search ?? ``} />
                        </div>
                        {services.map((service) => (
                            <div key={service.id}>
                                <h2> Nama: {service.name}</h2>
                                <p> Harga: {service.price} </p>
                                <p> Layanan </p>
                                <p> {service.min_usage} - {service.max_usage}</p>
                                <EditService selectedData={service} />
                                <DeleteService selectedData={service} />
                            </div>
                        ))}
                        <div className="my-3 bg-slate-50 p-2 rounded-md">
                            <Pagination
                                count={counts}
                                perPage={quantity}
                                currentPage={page}
                            />
                        </div>
                    </div>
            }
        </div>
    )
}