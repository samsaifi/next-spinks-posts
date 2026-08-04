// Components
export { default as ProductGrid } from "./components/ProductGrid";
export { default as ProductCard } from "./components/ProductCard";
export { default as ProductDetail } from "./components/ProductDetail";
export { default as Pagination } from "./components/Pagination";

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
  ProductGridProps,
} from "./types/product";
