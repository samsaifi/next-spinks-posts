"use client";

import React from "react";
import { FilterBarProps, ProductLayout } from "../types/product";
import { cn } from "../utils/helpers";

const DEFAULT_LAYOUT_ICONS: Record<ProductLayout, { label: string; icon: React.ReactNode }> = {
  grid: {
    label: "Grid View",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  list: {
    label: "List View",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="8" y1="6" x2="21" y2="6" />
        <line x1="8" y1="12" x2="21" y2="12" />
        <line x1="8" y1="18" x2="21" y2="18" />
        <line x1="3" y1="6" x2="3.01" y2="6" />
        <line x1="3" y1="12" x2="3.01" y2="12" />
        <line x1="3" y1="18" x2="3.01" y2="18" />
      </svg>
    ),
  },
  slider: {
    label: "Slider View",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M7 12h10M13 8l4 4-4 4" />
      </svg>
    ),
  },
  masonry: {
    label: "Masonry View",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="11" rx="1" />
        <rect x="14" y="3" width="7" height="6" rx="1" />
        <rect x="14" y="12" width="7" height="9" rx="1" />
        <rect x="3" y="17" width="7" height="4" rx="1" />
      </svg>
    ),
  },
  compact: {
    label: "Compact View",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="4" rx="1" />
        <rect x="3" y="10" width="18" height="4" rx="1" />
        <rect x="3" y="16" width="18" height="4" rx="1" />
      </svg>
    ),
  },
  table: {
    label: "Table View",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 3h18v18H3z" />
        <path d="M3 9h18M3 15h18M9 3v18" />
      </svg>
    ),
  },
  timeline: {
    label: "Timeline View",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="12" y1="2" x2="12" y2="22" />
        <circle cx="12" cy="6" r="2" />
        <circle cx="12" cy="12" r="2" />
        <circle cx="12" cy="18" r="2" />
      </svg>
    ),
  },
};

export default function FilterBar({
  showSearch = false,
  searchPlaceholder = "Search products...",
  searchQuery = "",
  onSearchChange,
  showCategoryFilter = false,
  categories = [],
  selectedCategory = "all",
  onCategoryChange,
  showTagFilter = false,
  tags = [],
  selectedTags = [],
  onTagToggle,
  showSort = false,
  sortBy = "default",
  onSortChange,
  sortOptions,
  allowLayoutSwitching = false,
  activeLayout = "grid",
  onLayoutChange,
  availableLayouts = ["grid", "list", "slider", "masonry", "compact", "table", "timeline"],
  className,
}: FilterBarProps) {
  const defaultSortOptions = sortOptions ?? [
    { label: "Default Sort", value: "default" },
    { label: "Title (A-Z)", value: "title-asc" },
    { label: "Title (Z-A)", value: "title-desc" },
    { label: "Date (Newest First)", value: "date-newest" },
    { label: "Date (Oldest First)", value: "date-oldest" },
    { label: "Price (Low to High)", value: "price-asc" },
    { label: "Price (High to Low)", value: "price-desc" },
  ];

  const hasControls =
    showSearch || showCategoryFilter || showSort || allowLayoutSwitching;

  if (!hasControls && !showTagFilter) return null;

  return (
    <div className={cn("sp-filter-bar", className)}>
      <div className="sp-filter-top">
        {showSearch && (
          <div className="sp-search-wrapper">
            <svg
              className="sp-search-icon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              className="sp-search-input"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="sp-search-clear"
                onClick={() => onSearchChange && onSearchChange("")}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        )}

        <div className="sp-filter-controls">
          {showCategoryFilter && categories.length > 0 && (
            <div className="sp-select-wrapper">
              <select
                className="sp-select"
                value={selectedCategory}
                onChange={(e) => onCategoryChange && onCategoryChange(e.target.value)}
                aria-label="Filter by category"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          )}

          {showSort && (
            <div className="sp-select-wrapper">
              <select
                className="sp-select"
                value={sortBy}
                onChange={(e) => onSortChange && onSortChange(e.target.value)}
                aria-label="Sort products"
              >
                {defaultSortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          {allowLayoutSwitching && availableLayouts.length > 1 && (
            <div className="sp-layout-switcher" role="radiogroup" aria-label="Display Layout Switcher">
              {availableLayouts.map((l) => {
                const layoutMeta = DEFAULT_LAYOUT_ICONS[l] ?? { label: l, icon: l };
                const isActive = activeLayout === l;
                return (
                  <button
                    key={l}
                    type="button"
                    className={cn("sp-layout-btn", isActive && "active")}
                    onClick={() => onLayoutChange && onLayoutChange(l)}
                    title={layoutMeta.label}
                    aria-label={layoutMeta.label}
                    aria-checked={isActive}
                    role="radio"
                  >
                    {layoutMeta.icon}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {showTagFilter && tags.length > 0 && (
        <div className="sp-tags-bar">
          <span className="sp-tags-label">Tags:</span>
          {tags.map((tag) => {
            const isSelected = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                className={cn("sp-tag-pill", isSelected && "active")}
                onClick={() => onTagToggle && onTagToggle(tag)}
              >
                #{tag}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
