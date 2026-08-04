"use client";

import React from "react";
import { MappedProduct, ProductConfig, ColumnsCount } from "../types/product";
import ProductCard from "./ProductCard";
import { cn } from "../utils/helpers";

export interface ProductMasonryProps {
  products: MappedProduct[];
  config?: ProductConfig;
  columns?: ColumnsCount;
  onSelect?: (product: MappedProduct) => void;
  renderCard?: (product: MappedProduct, index: number) => React.ReactNode;
  className?: string;
}

export default function ProductMasonry({
  products,
  config,
  columns = 3,
  onSelect,
  renderCard,
  className,
}: ProductMasonryProps) {
  const colCount = typeof columns === "number" ? columns : 3;

  return (
    <div
      className={cn("sp-masonry-wrapper", className)}
      style={{
        columnCount: colCount,
        columnGap: "1.5rem",
      }}
    >
      {products.map((product, idx) => (
        <div
          key={product.id || idx}
          className="sp-masonry-item"
          style={{ breakInside: "avoid", marginBottom: "1.5rem" }}
        >
          {renderCard ? (
            renderCard(product, idx)
          ) : (
            <ProductCard
              product={product}
              config={config}
              onSelect={onSelect}
              aspectRatio="auto"
            />
          )}
        </div>
      ))}
    </div>
  );
}
