"use client";

import React from "react";
import { PaginationProps } from "../types/product";
import { cn } from "../utils/helpers";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
  showPageNumbers = true,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages: number[] = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className={cn("sp-pagination", className)}>
      <button
        type="button"
        className="sp-pagination-btn"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Previous page"
      >
        ‹ Prev
      </button>

      {showPageNumbers &&
        pages.map((p) => (
          <button
            key={p}
            type="button"
            className={cn("sp-pagination-btn", p === currentPage && "active")}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        ))}

      <button
        type="button"
        className="sp-pagination-btn"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next page"
      >
        Next ›
      </button>
    </div>
  );
}
