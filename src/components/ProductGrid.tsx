"use client";

import React, { useState, useEffect, useRef } from "react";
import { ProductGridProps, MappedProduct } from "../types/product";
import ProductCard from "./ProductCard";
import ProductDetail from "./ProductDetail";
import Pagination from "./Pagination";
import ProductSlider from "./ProductSlider";
import ProductTable from "./ProductTable";
import ProductTimeline from "./ProductTimeline";
import ProductMasonry from "./ProductMasonry";
import FilterBar from "./FilterBar";
import { useProducts } from "../hooks/useProducts";
import { cn, getColumnsClassName, DEFAULT_SPINKS_CONFIG } from "../utils/helpers";

export default function ProductGrid<T = any>({
  catalogGroupId,
  groupId,
  endpoint,
  products: initialProducts,
  mapItem,
  config = DEFAULT_SPINKS_CONFIG,
  pageSize = 12,
  showSearch = false,
  searchPlaceholder = "Search products...",
  showCategoryFilter = false,
  categories: explicitCategories,
  showTagFilter = false,
  showSort = false,
  sortOptions,
  customSort,
  allowLayoutSwitching = false,
  availableLayouts = ["grid", "list", "slider", "masonry", "compact", "table", "timeline"],
  layout: initialLayout = "grid",
  columns = 3,
  gap,
  cardSize = "md",
  cardVariant = "auto",
  aspectRatio = "4:3",
  hoverAnimation = "lift",
  equalHeight = true,
  showCategory = true,
  showTags = true,
  showDate = true,
  sliderConfig,
  paginationMode = "traditional",
  loadMoreText = "Load More Products",
  theme = "light",
  className,
  renderEmpty,
  renderCard,
  renderTable,
  renderTimeline,
  renderSlider,
}: ProductGridProps<T>) {
  const [selectedProduct, setSelectedProduct] = useState<MappedProduct | null>(null);

  const activeGroupId = catalogGroupId ?? groupId;

  const {
    filteredProducts,
    paginatedProducts,
    loading,
    error,
    page,
    totalPages,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedTags,
    toggleTag,
    categories: autoCategories,
    tags,
    sortBy,
    setSortBy,
    activeLayout,
    setActiveLayout,
    setPage,
    loadMore,
    hasMore,
  } = useProducts<T>({
    catalogGroupId: activeGroupId,
    endpoint,
    config,
    initialData: initialProducts,
    mapItem,
    pageSize,
    autoFetch: true,
    initialLayout,
    paginationMode,
    customSort,
  });

  const observerRef = useRef<HTMLDivElement | null>(null);

  // Infinite Scroll Observer
  useEffect(() => {
    if (paginationMode !== "infinite" || !hasMore || loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = observerRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [paginationMode, hasMore, loading, loadMore]);

  const categories = explicitCategories || autoCategories;

  // Inline style for custom gap or column count overrides
  const customGridStyle: React.CSSProperties = {};
  if (gap !== undefined) {
    customGridStyle.gap = typeof gap === "number" ? `${gap}px` : gap;
  }
  if (typeof columns === "number") {
    customGridStyle.gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;
  }

  // Render layout delegate
  const renderLayoutContent = (items: MappedProduct[]) => {
    switch (activeLayout) {
      case "slider":
        if (renderSlider) return renderSlider(items);
        return (
          <ProductSlider
            products={items}
            config={config}
            sliderConfig={sliderConfig}
            onSelect={(p) => setSelectedProduct(p)}
            renderCard={renderCard}
          />
        );

      case "table":
        if (renderTable) return renderTable(items);
        return (
          <ProductTable
            products={items}
            config={config}
            onSelect={(p) => setSelectedProduct(p)}
          />
        );

      case "timeline":
        if (renderTimeline) return renderTimeline(items);
        return (
          <ProductTimeline
            products={items}
            config={config}
            onSelect={(p) => setSelectedProduct(p)}
            renderCard={renderCard}
          />
        );

      case "masonry":
        return (
          <ProductMasonry
            products={items}
            config={config}
            columns={columns}
            onSelect={(p) => setSelectedProduct(p)}
            renderCard={renderCard}
          />
        );

      case "list":
      case "compact":
      case "grid":
      default:
        return (
          <div
            className={cn(
              "sp-grid",
              activeLayout === "list" && "sp-layout-list",
              activeLayout === "compact" && "sp-layout-compact",
              activeLayout === "grid" && getColumnsClassName(columns)
            )}
            style={customGridStyle}
          >
            {items.map((product, idx) => {
              if (renderCard) {
                return (
                  <React.Fragment key={product.id || idx}>
                    {renderCard(product, idx)}
                  </React.Fragment>
                );
              }
              return (
                <ProductCard
                  key={product.id || idx}
                  product={product}
                  config={config}
                  layout={activeLayout}
                  size={cardSize}
                  variant={cardVariant}
                  aspectRatio={aspectRatio}
                  hoverAnimation={hoverAnimation}
                  equalHeight={equalHeight}
                  showCategory={showCategory}
                  showTags={showTags}
                  showDate={showDate}
                  onSelect={(p) => setSelectedProduct(p)}
                />
              );
            })}
          </div>
        );
    }
  };

  return (
    <div
      className={cn("sp-container", className)}
      data-theme={theme}
    >
      <FilterBar
        showSearch={showSearch}
        searchPlaceholder={searchPlaceholder}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        showCategoryFilter={showCategoryFilter}
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        showTagFilter={showTagFilter}
        tags={tags}
        selectedTags={selectedTags}
        onTagToggle={toggleTag}
        showSort={showSort}
        sortBy={sortBy}
        onSortChange={setSortBy}
        sortOptions={sortOptions}
        allowLayoutSwitching={allowLayoutSwitching}
        activeLayout={activeLayout}
        onLayoutChange={setActiveLayout}
        availableLayouts={availableLayouts}
      />

      {loading ? (
        <div className="sp-grid sp-skeleton-grid" style={customGridStyle}>
          {Array.from({ length: pageSize > 0 ? Math.min(pageSize, 6) : 6 }).map((_, idx) => (
            <div key={idx} className="sp-card sp-card-skeleton">
              <div className="sp-card-image-wrapper sp-skeleton" />
              <div className="sp-card-body">
                <div className="sp-skeleton sp-skeleton-text" style={{ width: "80%" }} />
                <div className="sp-skeleton sp-skeleton-text" style={{ width: "100%" }} />
                <div className="sp-skeleton sp-skeleton-text" style={{ width: "50%" }} />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="sp-empty-state sp-error-state">
          <p>Failed to load products. Please check group ID configuration.</p>
          <small>{error.message}</small>
        </div>
      ) : paginatedProducts.length === 0 ? (
        renderEmpty ?? (
          <div className="sp-empty-state">
            <p>No products found matching criteria.</p>
          </div>
        )
      ) : (
        <>
          {renderLayoutContent(paginatedProducts)}

          {/* Pagination controls based on mode */}
          {activeLayout !== "slider" && (
            <>
              {paginationMode === "traditional" && (
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  onPageChange={(p) => setPage(p)}
                />
              )}

              {paginationMode === "loadMore" && hasMore && (
                <div className="sp-load-more-wrapper">
                  <button
                    type="button"
                    className="sp-btn sp-btn-primary sp-btn-lg sp-load-more-btn"
                    onClick={loadMore}
                  >
                    {loadMoreText} ({paginatedProducts.length} of {filteredProducts.length})
                  </button>
                </div>
              )}

              {paginationMode === "infinite" && (
                <div ref={observerRef} className="sp-infinite-sentinel">
                  {hasMore && (
                    <div className="sp-infinite-spinner">
                      <div className="sp-spinner" />
                      <span>Loading more products...</span>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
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
