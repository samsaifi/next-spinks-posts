"use client";

import React from "react";
import { ProductCardProps } from "../types/product";
import {
  normalizeProduct,
  truncateText,
  formatPrice,
  formatDate,
  cn,
} from "../utils/helpers";

export default function ProductCard({
  product: rawProduct,
  config,
  onSelect,
  className,
  showDetailButton = true,
  showPdfButton = true,
  customBadge,
  layout = "grid",
  size = "md",
  variant = "auto",
  aspectRatio = "4:3",
  hoverAnimation = "lift",
  equalHeight = true,
  showCategory = true,
  showTags = true,
  showPrice = true,
  showDate = true,
  renderCustomActions,
}: ProductCardProps) {
  const product = normalizeProduct(rawProduct, undefined, config);

  const handleCardClick = (e: React.MouseEvent) => {
    // If click was on an anchor tag or button, don't trigger parent card select
    if ((e.target as HTMLElement).closest("a, button")) return;
    if (onSelect) onSelect(product);
  };

  // Determine card orientation variant based on layout or explicit prop
  const computedVariant =
    variant !== "auto"
      ? variant
      : layout === "list"
      ? "horizontal"
      : layout === "compact"
      ? "compact"
      : "vertical";

  const cardClasses = cn(
    "sp-card",
    `sp-card-${size}`,
    `sp-card-${computedVariant}`,
    `sp-aspect-${aspectRatio.replace(":", "-")}`,
    hoverAnimation !== "none" && `sp-hover-${hoverAnimation}`,
    equalHeight && "sp-card-equal-height",
    className
  );

  return (
    <div
      className={cardClasses}
      onClick={handleCardClick}
      style={{ cursor: onSelect ? "pointer" : "default" }}
      role="article"
      aria-label={product.title}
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

        {(customBadge || (showCategory && product.category)) && (
          <div className="sp-card-badges">
            {showCategory && product.category && (
              <span className="sp-badge sp-badge-category">{product.category}</span>
            )}
            {customBadge}
          </div>
        )}

        {showPrice && product.price !== undefined && (
          <div className="sp-card-price-overlay">
            {formatPrice(product.price)}
          </div>
        )}
      </div>

      <div className="sp-card-body">
        {showDate && (product.date || product.created_at) && (
          <div className="sp-card-meta">
            <span className="sp-card-date">{formatDate(product.date || product.created_at)}</span>
          </div>
        )}

        <h3 className="sp-card-title">{product.title}</h3>

        {product.description && computedVariant !== "compact" ? (
          <div
            className="sp-card-description"
            dangerouslySetInnerHTML={{
              __html: truncateText(
                product.description,
                computedVariant === "horizontal" ? 180 : size === "sm" ? 80 : 120
              ),
            }}
          />
        ) : null}

        {showTags && product.tags && product.tags.length > 0 && (
          <div className="sp-card-tags">
            {product.tags.slice(0, 3).map((tag, idx) => (
              <span key={idx} className="sp-tag-pill-sm">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="sp-card-footer">
          {renderCustomActions ? (
            renderCustomActions(product)
          ) : (
            <>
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
                  <span>PDF</span>
                </a>
              ) : (
                <div />
              )}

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
            </>
          )}
        </div>
      </div>
    </div>
  );
}
