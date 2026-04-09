"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
    count: number;
    perPage: number;
    currentPage: number;
};

export default function Pagination({ count, perPage, currentPage }: Props) {
    const router = useRouter();
    const searchParams = useSearchParams();
    
    const totalPages = Math.ceil(count / perPage);
    
    const handlePageChange = (page: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", page.toString());
        router.push(`?${params.toString()}`);
    };

    if (totalPages <= 1) return null;

    const renderPageNumbers = () => {
        const pages = [];
        const maxVisible = 5;
        
        if (totalPages <= maxVisible) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            if (currentPage <= 3) {
                for (let i = 1; i <= 4; i++) pages.push(i);
                pages.push(-1); // ellipsis
                pages.push(totalPages);
            } else if (currentPage >= totalPages - 2) {
                pages.push(1);
                pages.push(-1); // ellipsis
                for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
            } else {
                pages.push(1);
                pages.push(-1); // ellipsis
                for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
                pages.push(-1); // ellipsis
                pages.push(totalPages);
            }
        }
        
        return pages;
    };

    return (
        <div className="flex items-center justify-center gap-2">
            {/* Previous Button */}
            <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage <= 1}
                className="px-3 py-2 rounded-lg border border-blue-200 bg-white text-blue-600 
                         hover:bg-blue-50 hover:border-blue-300 disabled:opacity-50 
                         disabled:cursor-not-allowed transition-all text-sm font-medium
                         flex items-center gap-1"
            >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Previous</span>
            </button>
            
            {/* Page Numbers */}
            <div className="flex items-center gap-1">
                {renderPageNumbers().map((page, index) => (
                    page === -1 ? (
                        <span key={`ellipsis-${index}`} className="px-3 py-2 text-gray-400">...</span>
                    ) : (
                        <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`min-w-[40px] h-10 rounded-lg text-sm font-medium transition-all
                                ${currentPage === page 
                                    ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md" 
                                    : "border border-blue-200 bg-white text-gray-700 hover:bg-blue-50"
                                }`}
                        >
                            {page}
                        </button>
                    )
                ))}
            </div>
            
            {/* Next Button */}
            <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage >= totalPages}
                className="px-3 py-2 rounded-lg border border-blue-200 bg-white text-blue-600 
                         hover:bg-blue-50 hover:border-blue-300 disabled:opacity-50 
                         disabled:cursor-not-allowed transition-all text-sm font-medium
                         flex items-center gap-1"
            >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-4 h-4" />
            </button>
        </div>
    );
}