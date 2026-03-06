"use client"; //tanda kalau dia client component

import { getCookie } from "@/lib/client-cookies";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Services } from "@/app/types";
import { Textarea } from "@/components/ui/textarea";

const AddCustomer = ({
    serviceData
}: {
    serviceData: Services[]
}) => {
    const router = useRouter()
    const [open, setOpen] = useState<boolean>(false)
    const [username, setUsername] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [name, setName] = useState<string>("")
    const [phone, setPhone] = useState<string>("")
    const [address, setAddress] = useState<string>("")
    const [customer_number, setCustomerNumber] = useState<string>("")
    const [service_id, setServiceId] = useState<number>(0)

    const openModal = () => {
        setOpen(true)
        setName("")
        setUsername("")
        setPassword("")
        setPhone("")
        setAddress("")
        setCustomerNumber("")
        setServiceId(0)
    }

    const handleSubmit = async (e: FormEvent) => {
        try {
            e.preventDefault()
            const token = await getCookie('accessToken');
            const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/services`;
            const playload = JSON.stringify({
                name,
                username,
                password,
                phone,
                address,
                customer_number,
                service_id
            })

            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                    "Authorization": `Bearer  ${token}`,
                    "Content-Type": "application/json",
                },
                body: playload
            })

            const result = await response.json()
            if (result?.success) {
                // setIsShow(false)
                toast.success(result.message)
                setOpen(false)
                setTimeout(() => {
                    router.refresh()
                }, 1000);
            } else {
                toast.warning(result.message)
            }

        } catch (error) {
            console.log(error)
            toast.error(`Sorry, something went wrong, ${error}`)
        }
    }
    return (
        <div>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button onClick={openModal} variant="default">Add Data Customer</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-sm">
                    <form onSubmit={handleSubmit}>
                        <DialogHeader>
                            <DialogTitle>Add Customer</DialogTitle>
                            <DialogDescription>
                                Make changes to your customer data here. Click save when you&apos;re
                                done.
                            </DialogDescription>
                        </DialogHeader>
                        <FieldGroup>
                            <Field>
                                <Label htmlFor="username-1">Username</Label>
                                <input id="username-1" name="username" type="text" defaultValue="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
                            </Field>
                            <Field>
                                <Label htmlFor="password-1">Password</Label>
                                <input id="password-1" name="password" type="password" defaultValue="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                            </Field>
                            <Field>
                                <Label htmlFor="name-1">Name</Label>
                                <input id="name-1" name="name" type="text" defaultValue="Name" value={name} onChange={(e) => setName(e.target.value)} />
                            </Field>
                            <Field>
                                <Label htmlFor="phone">Phone</Label>
                                <input id="phone" name="phone" type="text" defaultValue="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
                            </Field>
                            <Field>
                                <Label htmlFor="address">Address</Label>
                                <textarea id="address" name="address" defaultValue="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
                            </Field>
                            <Field>
                                <Label htmlFor="customer_number">Customer ID</Label>
                                <input id="customer_number" name="customer_number" type="text" defaultValue="Customer ID" value={customer_number} onChange={(e) => setCustomerNumber(e.target.value)} />
                            </Field>
                            <Field>
                                <select
                                    className="w-full border p-2"
                                    value={service_id}
                                    onChange={(e) => setServiceId(Number(e.target.value))}
                                >
                                    <option value="">~Select Service~</option>
                                    {serviceData.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </Field>
                        </FieldGroup>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline">Cancel</Button>
                            </DialogClose>
                            <Button type="submit">Save changes</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>

    )
}

export default AddCustomer;