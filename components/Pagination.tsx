"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  total,
  limit,
}: {
  total: number;
  limit: number;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;
  const totalPages = Math.ceil(total / limit);

  if (totalPages <= 1) return null;

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());
    router.push(`/shop?${params.toString()}`);
  };

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3)
        pages.push(1, 2, 3, 4, "...", totalPages - 1, totalPages);
      else if (currentPage >= totalPages - 2)
        pages.push(
          1,
          2,
          "...",
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages,
        );
      else
        pages.push(
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages,
        );
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-between border-t border-gray-200 dark:border-gray-800 pt-6 mt-10 w-full transition-colors">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-full text-xs md:text-sm font-medium text-black dark:text-white hover:bg-gray-50 dark:hover:bg-[#1A1A1A] disabled:opacity-50 transition-colors"
      >
        <ChevronLeft size={16} /> Previous
      </button>

      <div className="flex items-center gap-1 md:gap-2 overflow-x-auto scrollbar-hide">
        {getPageNumbers().map((page, index) => (
          <button
            key={index}
            onClick={() => typeof page === "number" && handlePageChange(page)}
            disabled={page === "..."}
            className={`w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-lg text-xs md:text-sm shrink-0 transition-colors ${
              currentPage === page
                ? "bg-[#F0F0F0] dark:bg-[#1A1A1A] font-bold text-black dark:text-white"
                : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-full text-xs md:text-sm font-medium text-black dark:text-white hover:bg-gray-50 dark:hover:bg-[#1A1A1A] disabled:opacity-50 transition-colors"
      >
        Next <ChevronRight size={16} />
      </button>
    </div>
  );
}
