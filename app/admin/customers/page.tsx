import { Customer, Services } from "@/app/types";
import { Button } from "@/components/ui/button";
import { getCookies } from "@/lib/server-cookie";
import { get } from "http";
import { url } from "inspector/promises";
import AddCustomer from "./add";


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
            console.log(responseData.message);
            return {
                success: responseData?.success,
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
        }
    } catch (error) {
        console.log(error);
        return {
            success: false,
            data: [],
            message: "Failed to fetch services",
            count: 0,
        }
    }
}
async function getServices()
    : Promise<Services[]> {
    try {
        const token = await getCookies('accessToken');
        const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/services?quantity=100`;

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

        const responseData: ServiceData =
            await response.json();

        if (!response.ok) {
            console.log(responseData.message);
            return [];
        }

        return responseData.data;
    } catch (error) {
        console.log(error);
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
    const page = (await prop.searchParams)?.page || 1
    const quantity = (await prop.searchParams)?.quantity || 5
    const search = (await prop.searchParams)?.search || ""
    const { count: counts, data: customers } = await getCustomers(page, quantity, search);
    const services = await getServices();

    return (
        <div>
            <div className="m-2 bg-white rounded-lg p-3 border-t-4 border-t-primary shadow-md">
                <h4 className="text-xl font-bold mb-2">Customer Data</h4>
                <p className="text-sm text-slate-500 mb-4">
                    This Page displays customers data, view details, search, and manage service items by adding, editing, or deleting them. You can also view the total number of customers and navigate through pages of customer data.</p>
                <div className="flex justify-between items-center m-4">
                    {/*search bar*/}
                    <div className="flex items-center w-full max-w-md grow">
                    </div>
                    {/*add button*/}
                    <div className="ml=4">
                        <AddCustomer serviceData={services} />
                    </div>
                </div>
            </div>
            {
                customers.length == 0 ? "Data customer tidak ada" :
                    <div>
                        {customers.map((customer) => (
                            <div key={customer.id}>
                                <h2> Nama: {customer.name}</h2>
                                <p> customer_number: {customer.customer_number} </p>
                                <p> No. Telp: {customer.phone || "-"}</p>
                                <p> Alamat: {customer.address || "-"}</p>
                            </div>
                        ))}
                    </div>
            }
        </div>
    )
}