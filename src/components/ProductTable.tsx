"use client";

import React, { useState } from "react";
import { MappedProduct, ProductConfig } from "../types/product";
import { cn, formatPrice, formatDate, truncateText } from "../utils/helpers";

export interface ProductTableProps {
  products: MappedProduct[];
  config?: ProductConfig;
  onSelect?: (product: MappedProduct) => void;
  className?: string;
}

type SortField = "title" | "category" | "price" | "date";

export default function ProductTable({
  products,
  config,
  onSelect,
  className,
}: ProductTableProps) {
  const [sortField, setSortField] = useState<SortField>("title");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const handleHeaderClick = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedProducts = [...products].sort((a, b) => {
    let comparison = 0;
    switch (sortField) {
      case "title":
        comparison = (a.title || "").localeCompare(b.title || "");
        break;
      case "category":
        comparison = (a.category || "").localeCompare(b.category || "");
        break;
      case "price": {
        const valA = typeof a.price === "number" ? a.price : parseFloat(String(a.price || 0));
        const valB = typeof b.price === "number" ? b.price : parseFloat(String(b.price || 0));
        comparison = valA - valB;
        break;
      }
      case "date": {
        const dateA = new Date(a.date || a.created_at || 0).getTime();
        const dateB = new Date(b.date || b.created_at || 0).getTime();
        comparison = dateA - dateB;
        break;
      }
    }
    return sortDirection === "asc" ? comparison : -comparison;
  });

  const renderSortIndicator = (field: SortField) => {
    if (sortField !== field) {
      return (
        <span className="sp-table-sort-icon muted" aria-hidden="true">
          ↕
        </span>
      );
    }
    return (
      <span className="sp-table-sort-icon active" aria-hidden="true">
        {sortDirection === "asc" ? "↑" : "↓"}
      </span>
    );
  };

  return (
    <div className={cn("sp-table-container", className)}>
      <table className="sp-table" role="grid" aria-label="Products Table">
        <thead>
          <tr>
            <th scope="col" style={{ width: "80px" }}>Image</th>
            <th
              scope="col"
              className="sp-table-th-sortable"
              onClick={() => handleHeaderClick("title")}
              aria-sort={sortField === "title" ? (sortDirection === "asc" ? "ascending" : "descending") : "none"}
            >
              Product {renderSortIndicator("title")}
            </th>
            <th
              scope="col"
              className="sp-table-th-sortable"
              onClick={() => handleHeaderClick("category")}
              aria-sort={sortField === "category" ? (sortDirection === "asc" ? "ascending" : "descending") : "none"}
            >
              Category {renderSortIndicator("category")}
            </th>
            <th
              scope="col"
              className="sp-table-th-sortable"
              onClick={() => handleHeaderClick("price")}
              aria-sort={sortField === "price" ? (sortDirection === "asc" ? "ascending" : "descending") : "none"}
            >
              Price {renderSortIndicator("price")}
            </th>
            <th
              scope="col"
              className="sp-table-th-sortable"
              onClick={() => handleHeaderClick("date")}
              aria-sort={sortField === "date" ? (sortDirection === "asc" ? "ascending" : "descending") : "none"}
            >
              Date {renderSortIndicator("date")}
            </th>
            <th scope="col" style={{ textAlign: "right" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sortedProducts.map((product) => (
            <tr
              key={product.id}
              className="sp-table-row"
              onClick={() => onSelect && onSelect(product)}
              style={{ cursor: onSelect ? "pointer" : "default" }}
            >
              <td className="sp-table-td-image">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.title}
                    className="sp-table-thumb"
                    loading="lazy"
                  />
                ) : (
                  <div className="sp-table-thumb-fallback">No Img</div>
                )}
              </td>
              <td>
                <div className="sp-table-title">{product.title}</div>
                {product.description && (
                  <div className="sp-table-desc">{truncateText(product.description, 70)}</div>
                )}
              </td>
              <td>
                {product.category ? (
                  <span className="sp-badge">{product.category}</span>
                ) : (
                  <span className="sp-table-muted">-</span>
                )}
              </td>
              <td>
                {product.price !== undefined ? (
                  <strong className="sp-table-price">{formatPrice(product.price)}</strong>
                ) : (
                  <span className="sp-table-muted">-</span>
                )}
              </td>
              <td>
                <span className="sp-table-date">
                  {formatDate(product.date || product.created_at)}
                </span>
              </td>
              <td style={{ textAlign: "right" }}>
                <div className="sp-table-actions">
                  {product.pdf && (
                    <a
                      href={product.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sp-btn sp-btn-sm sp-btn-pdf"
                      title="Download PDF"
                      onClick={(e) => e.stopPropagation()}
                    >
                      PDF
                    </a>
                  )}
                  {onSelect && (
                    <button
                      type="button"
                      className="sp-btn sp-btn-sm sp-btn-outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelect(product);
                      }}
                    >
                      Details
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
