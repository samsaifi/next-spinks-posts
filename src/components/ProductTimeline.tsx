"use client";

import React from "react";
import { MappedProduct, ProductConfig } from "../types/product";
import { cn, formatDate, truncateText } from "../utils/helpers";

export interface ProductTimelineProps {
  products: MappedProduct[];
  config?: ProductConfig;
  onSelect?: (product: MappedProduct) => void;
  renderCard?: (product: MappedProduct, index: number) => React.ReactNode;
  className?: string;
}

export default function ProductTimeline({
  products,
  config,
  onSelect,
  renderCard,
  className,
}: ProductTimelineProps) {
  return (
    <div className={cn("sp-timeline-wrapper", className)}>
      <div className="sp-timeline-line" aria-hidden="true" />
      {products.map((product, idx) => {
        const isEven = idx % 2 === 0;
        const dateFormatted = formatDate(product.date || product.created_at);

        return (
          <div
            key={product.id || idx}
            className={cn("sp-timeline-item", isEven ? "sp-timeline-left" : "sp-timeline-right")}
          >
            <div className="sp-timeline-node" aria-hidden="true">
              <div className="sp-timeline-node-inner" />
            </div>

            <div className="sp-timeline-content">
              {dateFormatted && (
                <div className="sp-timeline-date">{dateFormatted}</div>
              )}

              {renderCard ? (
                renderCard(product, idx)
              ) : (
                <div
                  className="sp-card sp-timeline-card"
                  onClick={() => onSelect && onSelect(product)}
                  style={{ cursor: onSelect ? "pointer" : "default" }}
                >
                  {product.image && (
                    <div className="sp-card-image-wrapper">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="sp-card-image"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="sp-card-body">
                    {product.category && (
                      <span className="sp-badge" style={{ marginBottom: "0.5rem" }}>
                        {product.category}
                      </span>
                    )}
                    <h3 className="sp-card-title">{product.title}</h3>
                    {product.description && (
                      <p className="sp-card-description">
                        {truncateText(product.description, 140)}
                      </p>
                    )}
                    <div className="sp-card-footer">
                      {product.pdf && (
                        <a
                          href={product.pdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sp-btn sp-btn-sm sp-btn-pdf"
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
                          View Details
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
