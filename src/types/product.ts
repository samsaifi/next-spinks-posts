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
 * Configuration interface for Spinks World API.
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
  tags?: string[];
  status?: number | string;
  created_at?: string;
  updated_at?: string;
  date?: string;
  seo?: {
    title?: string;
    description?: string;
  };
  attributes?: Record<string, any>;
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
 * Display Layout options.
 */
export type ProductLayout =
  | "grid"
  | "list"
  | "slider"
  | "masonry"
  | "compact"
  | "table"
  | "timeline";

/**
 * Column count settings for responsive grid layout.
 */
export type ColumnsCount =
  | 2
  | 3
  | 4
  | 5
  | {
      sm?: number;
      md?: number;
      lg?: number;
      xl?: number;
    };

/**
 * Card size options.
 */
export type CardSize = "sm" | "md" | "lg";

/**
 * Card layout orientation variants.
 */
export type CardVariant = "vertical" | "horizontal" | "compact" | "auto";

/**
 * Image aspect ratio options.
 */
export type AspectRatio = "1:1" | "4:3" | "16:9" | "auto";

/**
 * Card hover animation options.
 */
export type HoverAnimation = "zoom" | "lift" | "glow" | "float" | "none";

/**
 * Pagination modes.
 */
export type PaginationMode = "traditional" | "loadMore" | "infinite";

/**
 * Theme mode options.
 */
export type ThemeMode = "light" | "dark" | "auto";

/**
 * Sort options for products.
 */
export type SortOption =
  | "default"
  | "title-asc"
  | "title-desc"
  | "date-newest"
  | "date-oldest";

/**
 * Carousel / Slider Configuration options.
 */
export interface SliderConfig {
  loop?: boolean;
  autoplay?: boolean;
  autoplayInterval?: number;
  showArrows?: boolean;
  showDots?: boolean;
  slidesPerView?: number | { sm?: number; md?: number; lg?: number };
  swipeable?: boolean;
  keyboardNav?: boolean;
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
  
  // Customization props
  layout?: ProductLayout;
  size?: CardSize;
  variant?: CardVariant;
  aspectRatio?: AspectRatio;
  hoverAnimation?: HoverAnimation;
  equalHeight?: boolean;
  showCategory?: boolean;
  showTags?: boolean;
  showDate?: boolean;
  renderCustomActions?: (product: MappedProduct) => React.ReactNode;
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
 * Props for FilterBar component.
 */
export interface FilterBarProps {
  showSearch?: boolean;
  searchPlaceholder?: string;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;

  showCategoryFilter?: boolean;
  categories?: string[];
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;

  showTagFilter?: boolean;
  tags?: string[];
  selectedTags?: string[];
  onTagToggle?: (tag: string) => void;

  showSort?: boolean;
  sortBy?: string;
  onSortChange?: (sortBy: string) => void;
  sortOptions?: { label: string; value: string }[];

  allowLayoutSwitching?: boolean;
  activeLayout?: ProductLayout;
  onLayoutChange?: (layout: ProductLayout) => void;
  availableLayouts?: ProductLayout[];
  className?: string;
}

/**
 * Props for ProductGrid component.
 */
export interface ProductGridProps<T = any> {
  /** Catalog Category Group ID (e.g. 13). Endpoint will be constructed automatically. */
  catalogGroupId?: number | string;

  /** Alias for catalogGroupId (optional) */
  groupId?: number | string;

  /** Custom endpoint URL override (optional, defaults to constructed URL from catalogGroupId) */
  endpoint?: string;

  /** Pre-fetched or initial products array */
  products?: T[] | MappedProduct[];

  /** Mapping function to transform raw API items into MappedProduct format */
  mapItem?: ItemMapper<T, MappedProduct>;

  /** Custom configuration object (optional, defaults to DEFAULT_SPINKS_CONFIG) */
  config?: ProductConfig;

  /** Items per page for client-side pagination. Set to 0 or undefined to disable pagination. */
  pageSize?: number;

  /** Enable search filter bar above grid */
  showSearch?: boolean;

  /** Search bar placeholder text */
  searchPlaceholder?: string;

  /** Enable category filter dropdown / pills */
  showCategoryFilter?: boolean;

  /** Predefined categories or auto-extracted if empty */
  categories?: string[];

  /** Enable tag filter pills */
  showTagFilter?: boolean;

  /** Enable sorting control */
  showSort?: boolean;

  /** Custom sort dropdown options */
  sortOptions?: { label: string; value: string }[];

  /** Custom sorting comparison function */
  customSort?: (a: MappedProduct, b: MappedProduct, sortBy: string) => number;

  /** Allow end user to switch layouts dynamically */
  allowLayoutSwitching?: boolean;

  /** Available layouts user can switch between */
  availableLayouts?: ProductLayout[];

  /** Display Layout mode (default: "grid") */
  layout?: ProductLayout;

  /** Grid column counts (e.g. 2, 3, 4, 5 or { sm: 1, md: 2, lg: 3, xl: 4 }) */
  columns?: ColumnsCount;

  /** Custom gap spacing (e.g. "1.5rem", "20px", 24) */
  gap?: string | number;

  /** Card size customization */
  cardSize?: CardSize;

  /** Card orientation variant */
  cardVariant?: CardVariant;

  /** Card image aspect ratio */
  aspectRatio?: AspectRatio;

  /** Card hover animation */
  hoverAnimation?: HoverAnimation;

  /** Equal-height cards */
  equalHeight?: boolean;

  /** Display category badge on cards */
  showCategory?: boolean;

  /** Display tags on cards */
  showTags?: boolean;

  /** Display date badge on cards */
  showDate?: boolean;

  /** Slider view configuration */
  sliderConfig?: SliderConfig;

  /** Pagination option mode: traditional, loadMore, infinite */
  paginationMode?: PaginationMode;

  /** Text for Load More button */
  loadMoreText?: string;

  /** Theme mode (light, dark, auto) */
  theme?: ThemeMode;

  /** Next.js revalidate cache time in seconds (default 3600) */
  revalidate?: number | false;

  /** Custom CSS class for grid container */
  className?: string;

  /** Custom renderer for empty state */
  renderEmpty?: React.ReactNode;

  /** Custom card renderer override */
  renderCard?: (product: MappedProduct, index: number) => React.ReactNode;

  /** Custom render override for Table layout */
  renderTable?: (products: MappedProduct[]) => React.ReactNode;

  /** Custom render override for Timeline layout */
  renderTimeline?: (products: MappedProduct[]) => React.ReactNode;

  /** Custom render override for Slider layout */
  renderSlider?: (products: MappedProduct[]) => React.ReactNode;
}
