// Components
export { default as ProductGrid } from "./components/ProductGrid";
export { default as ProductCard } from "./components/ProductCard";
export { default as ProductDetail } from "./components/ProductDetail";
export { default as Pagination } from "./components/Pagination";
export { default as ProductSlider } from "./components/ProductSlider";
export { default as ProductTable } from "./components/ProductTable";
export { default as ProductTimeline } from "./components/ProductTimeline";
export { default as ProductMasonry } from "./components/ProductMasonry";
export { default as FilterBar } from "./components/FilterBar";

// Hooks
export { useProducts } from "./hooks/useProducts";
export type { UseProductsOptions, UseProductsReturn } from "./hooks/useProducts";

// Services
export { getProducts } from "./services/api";

// Helpers & Utilities
export {
  DEFAULT_SPINKS_CONFIG,
  spinksWorldMapper,
  normalizeProduct,
  paginateItems,
  truncateText,
  formatPrice,
  formatDate,
  getColumnsClassName,
  cn,
} from "./utils/helpers";

// Types
export type {
  Product,
  ProductConfig,
  MappedProduct,
  ItemMapper,
  FetchOptions,
  PaginationProps,
  ProductCardProps,
  ProductDetailProps,
  FilterBarProps,
  ProductGridProps,
  ProductLayout,
  ColumnsCount,
  CardSize,
  CardVariant,
  AspectRatio,
  HoverAnimation,
  PaginationMode,
  ThemeMode,
  SortOption,
  SliderConfig,
} from "./types/product";
