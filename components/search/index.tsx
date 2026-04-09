"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search as SearchIcon } from "lucide-react";
import { useState, useEffect } from "react";

type Props = {
    search?: string;
    placeholder?: string;
};

export default function Search({ search = "", placeholder = "Cari..." }: Props) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [searchValue, setSearchValue] = useState(search);

    useEffect(() => {
        setSearchValue(search);
    }, [search]);

    const handleSearch = (value: string) => {
        setSearchValue(value);
        
        const params = new URLSearchParams(searchParams.toString());
        if (value) {
            params.set("search", value);
            params.set("page", "1");
        } else {
            params.delete("search");
        }
        router.push(`?${params.toString()}`);
    };

    return (
        <div className="relative w-full">
            <input
                type="text"
                value={searchValue}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder={placeholder}
                className="w-full pl-10 pr-4 py-2 bg-white/50 border border-blue-200 rounded-xl text-gray-900 
                         placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 
                         focus:border-transparent transition-all duration-300 hover:border-blue-300"
            />
            <SearchIcon className="absolute left-3 top-2.5 h-4 w-4 text-blue-400" />
        </div>
    );
}