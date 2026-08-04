"use client";

import React from "react";
import { ProductCardProps } from "../types/product";
import { normalizeProduct, truncateText, cn } from "../utils/helpers";

export default function ProductCard({
  product: rawProduct,
  config,
  onSelect,
  className,
  showDetailButton = true,
  showPdfButton = true,
  customBadge,
}: ProductCardProps) {
  const product = normalizeProduct(rawProduct, undefined, config);

  const handleCardClick = (e: React.MouseEvent) => {
    // If click was on an anchor tag or button, don't trigger parent card select
    if ((e.target as HTMLElement).closest("a, button")) return;
    if (onSelect) onSelect(product);
  };

  return (
    <div
      className={cn("sp-card", className)}
      onClick={handleCardClick}
      style={{ cursor: onSelect ? "pointer" : "default" }}
    >
      <div className="sp-card-image-wrapper">
        {product.image ? (
          <img
            src={product.image}
            alt={product.title || "Product image"}
            className="sp-card-image"
            loading="lazy"
          />
        ) : (
          <div className="sp-card-image-fallback">No Image Available</div>
        )}
        {customBadge && (
          <div style={{ position: "absolute", top: "10px", right: "10px" }}>
            {customBadge}
          </div>
        )}
      </div>

      <div className="sp-card-body">
        <h3 className="sp-card-title">{product.title}</h3>

        {product.description ? (
          <div
            className="sp-card-description"
            dangerouslySetInnerHTML={{
              __html: truncateText(product.description, 120),
            }}
          />
        ) : null}

        <div className="sp-card-footer">
          {showPdfButton && product.pdf ? (
            <a
              href={product.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="sp-btn sp-btn-pdf"
              title="Download Catalogue PDF"
              onClick={(e) => e.stopPropagation()}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download PDF
            </a>
          ) : <div />}

          {showDetailButton && onSelect ? (
            <button
              type="button"
              className="sp-btn sp-btn-outline"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(product);
              }}
            >
              View Details
            </button>
          ) : product.link ? (
            <a
              href={product.link}
              target="_blank"
              rel="noopener noreferrer"
              className="sp-btn sp-btn-primary"
              onClick={(e) => e.stopPropagation()}
            >
              View Link
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
