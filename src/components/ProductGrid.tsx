"use client";

import React, { useState } from "react";
import { ProductGridProps, MappedProduct } from "../types/product";
import ProductCard from "./ProductCard";
import ProductDetail from "./ProductDetail";
import Pagination from "./Pagination";
import { useProducts } from "../hooks/useProducts";
import { cn } from "../utils/helpers";

export default function ProductGrid<T = any>({
  endpoint,
  products: initialProducts,
  mapItem,
  config,
  groupId,
  pageSize = 12,
  showSearch = false,
  searchPlaceholder = "Search products...",
  className,
  renderEmpty,
  renderCard,
}: ProductGridProps<T>) {
  const [selectedProduct, setSelectedProduct] = useState<MappedProduct | null>(null);

  const {
    paginatedProducts,
    loading,
    error,
    page,
    totalPages,
    searchQuery,
    setSearchQuery,
    setPage,
  } = useProducts<T>({
    endpoint,
    groupId,
    config,
    initialData: initialProducts,
    mapItem,
    pageSize,
    autoFetch: true,
  });

  return (
    <div className={cn("sp-container", className)}>
      {showSearch && (
        <div className="sp-search-wrapper">
          <input
            type="text"
            className="sp-search-input"
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
          />
        </div>
      )}

      {loading ? (
        <div className="sp-grid">
          {Array.from({ length: pageSize > 0 ? Math.min(pageSize, 6) : 6 }).map((_, idx) => (
            <div
              key={idx}
              className="sp-card"
              style={{ minHeight: "320px", padding: "1rem" }}
            >
              <div className="sp-skeleton" style={{ width: "100%", height: "180px", marginBottom: "1rem" }} />
              <div className="sp-skeleton" style={{ width: "70%", height: "20px", marginBottom: "0.5rem" }} />
              <div className="sp-skeleton" style={{ width: "100%", height: "14px", marginBottom: "0.25rem" }} />
              <div className="sp-skeleton" style={{ width: "40%", height: "14px" }} />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="sp-empty-state" style={{ color: "#ef4444" }}>
          <p>Failed to load products. Please check endpoint configuration.</p>
          <small>{error.message}</small>
        </div>
      ) : paginatedProducts.length === 0 ? (
        renderEmpty ?? (
          <div className="sp-empty-state">
            <p>No products found.</p>
          </div>
        )
      ) : (
        <>
          <div className="sp-grid">
            {paginatedProducts.map((product, idx) => {
              if (renderCard) {
                return <React.Fragment key={product.id}>{renderCard(product, idx)}</React.Fragment>;
              }
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  config={config}
                  onSelect={(p) => setSelectedProduct(p)}
                />
              );
            })}
          </div>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={(p) => setPage(p)}
          />
        </>
      )}

      <ProductDetail
        product={selectedProduct}
        isOpen={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
        config={config}
      />
    </div>
  );
}
