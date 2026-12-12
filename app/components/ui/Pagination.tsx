import React from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
interface TProps {
  currentPage: number;
  totalPosts: number;
  postsPerPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number | string>>;
}

export default function Pagination({
  totalPosts,
  postsPerPage,
  setCurrentPage,
  currentPage,
}: TProps) {
  // Desktop pagination
  let pagesDesktop = [];
  for (let i = 1; i <= Math.ceil(totalPosts / postsPerPage); i++) {
    pagesDesktop.push(i);
  }

  // Tablet pagination
  const totalPages = Math.ceil(totalPosts / postsPerPage);

  const getPaginationPages = () => {
    if (totalPages <= 4) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= 2) {
      return [1, 2, "...", totalPages];
    }

    if (currentPage >= totalPages - 1) {
      return [1, "...", totalPages - 1, totalPages];
    }

    return [1, "...", currentPage, "...", totalPages];
  };

  const pages = getPaginationPages();

  return (
    <div
      className={`${pages.length === 1 ? "hidden" : "flex justify-between items-center"}`}
    >
      <button
        onClick={() => setCurrentPage(currentPage - 1)}
        disabled={currentPage <= 1}
        className="p-4 border flex gap-4 items-center rounded-lg cursor-pointer hover:bg-Purple duration-450 hover:text-white text-Gray-900 disabled:cursor-not-allowed"
      >
        <FaChevronLeft />
        <span className="hidden sm:block text-sm">Prev</span>
      </button>
      <div className="sm:hidden flex gap-2 items-center">
        {pages.map((page, idx) => {
          if (page === "...") {
            return (
              <span
                key={`ellipsis-${idx}`}
                className="size-10 flex items-center justify-center"
              >
                ...
              </span>
            );
          }

          return (
            <button
              key={page}
              className={`p-4 border rounded-lg size-10 flex justify-center items-center cursor-pointer ${page === currentPage ? "bg-Purple text-white" : ""}
        `}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          );
        })}
      </div>
      <div className="hidden sm:flex gap-2 items-center">
        {pagesDesktop.map((page) => (
          <button
            key={page}
            className={`
          p-4 border border-Beige-100 rounded-lg size-10
          flex justify-center items-center cursor-pointer
          ${page === currentPage ? "bg-Purple text-white" : ""}
        `}
            onClick={() => setCurrentPage(page)}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className="p-4 border flex gap-4 items-center rounded-lg cursor-pointer hover:bg-Purple duration-450 hover:text-white disabled:cursor-not-allowed"
      >
        <span className="hidden sm:block text-sm">Next</span>
        <FaChevronRight />
      </button>
    </div>
  );
}
