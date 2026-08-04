import React from "react";

/**
 * Legacy Spinks World raw product interface.
 */
export interface Product {
  id: number;
  title: string;
  description: string;
  meta_title: string;
  meta_des: string;
  filename: string;
  thumbnailname: string;
  created_at: string;
  updated_at: string;
  scata_id: number;
  status: number;
  link: string | null;
}

/**
 * Legacy configuration interface for Spinks World API.
 */
export interface ProductConfig {
  api: string;
  imagePath: string;
  pdfPath: string;
}

/**
 * Standardized, mapped product model used by next-spinks-posts components.
 */
export interface MappedProduct {
  id: number | string;
  title: string;
  description?: string;
  image?: string;
  pdf?: string;
  link?: string | null;
  category?: string;
  price?: number | string;
  status?: number | string;
  created_at?: string;
  updated_at?: string;
  seo?: {
    title?: string;
    description?: string;
  };
  raw?: any;
}

/**
 * Function type that transforms raw API items into a standardized MappedProduct.
 */
export type ItemMapper<T = any, R = MappedProduct> = (item: T, index?: number) => R;

/**
 * Fetch options for API client.
 */
export interface FetchOptions<T = any, R = MappedProduct> {
  revalidate?: number | false;
  cache?: RequestCache;
  headers?: Record<string, string>;
  mapItem?: ItemMapper<T, R>;
  signal?: AbortSignal;
}

/**
 * Props for Pagination component.
 */
export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  className?: string;
  showPageNumbers?: boolean;
}

/**
 * Props for ProductCard component.
 */
export interface ProductCardProps {
  key?: React.Key;
  product: MappedProduct;
  config?: ProductConfig;
  onSelect?: (product: MappedProduct) => void;
  className?: string;
  showDetailButton?: boolean;
  showPdfButton?: boolean;
  customBadge?: React.ReactNode;
}

/**
 * Props for ProductDetail component modal.
 */
export interface ProductDetailProps {
  product: MappedProduct | null;
  isOpen: boolean;
  onClose: () => void;
  config?: ProductConfig;
  className?: string;
}

/**
 * Props for ProductGrid component.
 */
export interface ProductGridProps<T = any> {
  /** Endpoint URL to fetch items from, or full JSON dataset */
  endpoint?: string;

  /** Pre-fetched or initial products array */
  products?: T[] | MappedProduct[];

  /** Mapping function to transform raw API items into MappedProduct format */
  mapItem?: ItemMapper<T, MappedProduct>;

  /** Legacy Spinks World configuration object (optional) */
  config?: ProductConfig;

  /** Legacy Spinks World Group ID (optional) */
  groupId?: number;

  /** Items per page for client-side pagination. Set to 0 or undefined to disable pagination. */
  pageSize?: number;

  /** Enable search filter bar above grid */
  showSearch?: boolean;

  /** Search bar placeholder text */
  searchPlaceholder?: string;

  /** Next.js revalidate cache time in seconds (default 3600) */
  revalidate?: number | false;

  /** Grid column counts (e.g. { sm: 1, md: 2, lg: 3 }) */
  columns?: {
    sm?: number;
    md?: number;
    lg?: number;
  };

  /** Custom CSS class for grid container */
  className?: string;

  /** Custom renderer for empty state */
  renderEmpty?: React.ReactNode;

  /** Custom card renderer override */
  renderCard?: (product: MappedProduct, index: number) => React.ReactNode;
}
