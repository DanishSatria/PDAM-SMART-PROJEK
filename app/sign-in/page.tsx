"use client"; //tanda kalau dia client component

import { useState } from "react";
import { storeCookie } from "@/lib/client-cookies";

export default function SignInPage() {
    const [username, setUsername] = useState<string>("");
    // const [name, setName] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    // const [phone, setPhone] = useState<string>("");

    async function handleSignIn(e: React.FormEvent) {
        e.preventDefault()
        try {
            const request = JSON.stringify({
                username,
                password,
                // name,
                // phone
            })
            const url = `${process.env.NEXT_PUBLIC_BASE_API_URL}/auth`
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "app-key": `${process.env.NEXT_PUBLIC_APP_KEY}`
                },
                body: request
            })
            if (!response.ok) { // false
                alert("Login failed")
                return;
            }
            const responseData = await response.json()
            storeCookie('accessToken', responseData.token); // 1 day
            if (responseData.role === 'ADMIN') {
                window.location.href = '/admin/dashboard'
            } else {
                window.location.href = '/customer/dashboard'
            }
            alert(responseData.message)
        } catch (error) {
            console.error("Error during sign in:", error);
        }
    }

    return (
        <div className="w-full h-dvh bg-blue-50 p-3 flex items-center justify-center">
            <div className="bg-white p-10 w-full md:w-1/2 lg:w-1/3 rounded-lg">
                <h1 className="text-center font-bold text-blue-800 text-2xl">
                    Sign In
                </h1>

                <form className="my-3" onSubmit={handleSignIn}>
                    <label htmlFor="username" className="text-sm font-semibold text-blue-500">Username</label>
                    <input type="text" id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full p-2 border border-blue-500 text-slate-900 mb-2 rounded" />

                    <label htmlFor="password" className="text-sm font-semibold text-blue-500">Password</label>
                    <input type="password" id="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        className="w-full p-2 border border-blue-500 text-slate-900 mb-2 rounded" />

                    {/* <label htmlFor="name" className="text-sm font-semibold text-blue-500">Name</label>
                    <input type="text" id="name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="w-full p-2 border border-blue-500 text-slate-900 mb-2 rounded" />

                    <label htmlFor="phone" className="text-sm font-semibold text-blue-500">Phone</label>
                    <input type="text" id="phone"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        className="w-full p-2 border border-blue-500 text-slate-900 mb-2 rounded" /> */}

                    <button type="submit"
                        className="w-full bg-blue-500 text-white p-2 font-semibold hover:bg-blue-600 rounded">
                        Sign In
                    </button>

                </form>
            </div>
        </div>
    )
}