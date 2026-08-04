"use client";

import React, { useEffect } from "react";
import { ProductDetailProps } from "../types/product";
import { cn } from "../utils/helpers";

export default function ProductDetail({
  product,
  isOpen,
  onClose,
  className,
}: ProductDetailProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  return (
    <div className="sp-modal-overlay" onClick={onClose}>
      <div
        className={cn("sp-modal-content", className)}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="sp-modal-close"
          onClick={onClose}
          aria-label="Close detail modal"
        >
          ✕
        </button>

        {product.image && (
          <div style={{ marginBottom: "1.25rem", borderRadius: "8px", overflow: "hidden" }}>
            <img
              src={product.image}
              alt={product.title}
              style={{ width: "100%", maxHeight: "350px", objectFit: "cover" }}
            />
          </div>
        )}

        <h2 style={{ fontSize: "1.5rem", marginTop: 0, marginBottom: "0.75rem", color: "var(--sp-text)" }}>
          {product.title}
        </h2>

        {product.category && (
          <span
            style={{
              display: "inline-block",
              backgroundColor: "var(--sp-primary-light)",
              color: "var(--sp-primary)",
              padding: "0.25rem 0.75rem",
              borderRadius: "20px",
              fontSize: "0.8rem",
              fontWeight: 600,
              marginBottom: "1rem",
            }}
          >
            {product.category}
          </span>
        )}

        {product.description && (
          <div
            style={{
              fontSize: "0.95rem",
              lineHeight: "1.6",
              color: "#334155",
              marginBottom: "1.5rem",
            }}
            dangerouslySetInnerHTML={{ __html: product.description }}
          />
        )}

        {product.seo?.description && product.seo.description !== product.description && (
          <div
            style={{
              backgroundColor: "#f8fafc",
              padding: "0.75rem 1rem",
              borderRadius: "8px",
              borderLeft: "4px solid var(--sp-primary)",
              marginBottom: "1.5rem",
              fontSize: "0.85rem",
              color: "#475569",
            }}
          >
            <strong>SEO Description:</strong> {product.seo.description}
          </div>
        )}

        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end" }}>
          {product.pdf && (
            <a
              href={product.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="sp-btn sp-btn-pdf"
            >
              Download PDF Document
            </a>
          )}
          {product.link && (
            <a
              href={product.link}
              target="_blank"
              rel="noopener noreferrer"
              className="sp-btn sp-btn-primary"
            >
              Visit Product Link
            </a>
          )}
          <button type="button" className="sp-btn sp-btn-outline" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
