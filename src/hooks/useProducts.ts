"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import {
  MappedProduct,
  ProductConfig,
  ItemMapper,
  ProductLayout,
  PaginationMode,
} from "../types/product";
import { getProducts } from "../services/api";
import { normalizeProduct } from "../utils/helpers";

export interface UseProductsOptions<T = any> {
  endpoint?: string;
  groupId?: number;
  config?: ProductConfig;
  initialData?: T[] | MappedProduct[];
  mapItem?: ItemMapper<T, MappedProduct>;
  pageSize?: number;
  autoFetch?: boolean;
  initialLayout?: ProductLayout;
  paginationMode?: PaginationMode;
  customSort?: (a: MappedProduct, b: MappedProduct, sortBy: string) => number;
}

export interface UseProductsReturn {
  products: MappedProduct[];
  filteredProducts: MappedProduct[];
  paginatedProducts: MappedProduct[];
  loading: boolean;
  error: Error | null;
  page: number;
  totalPages: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedTags: string[];
  toggleTag: (tag: string) => void;
  setSelectedTags: (tags: string[]) => void;
  categories: string[];
  tags: string[];
  sortBy: string;
  setSortBy: (sortBy: string) => void;
  activeLayout: ProductLayout;
  setActiveLayout: (layout: ProductLayout) => void;
  setPage: (page: number) => void;
  visibleCount: number;
  loadMore: () => void;
  hasMore: boolean;
  refetch: () => Promise<void>;
}

export function useProducts<T = any>({
  endpoint,
  groupId,
  config,
  initialData,
  mapItem,
  pageSize = 0,
  autoFetch = true,
  initialLayout = "grid",
  paginationMode = "traditional",
  customSort,
}: UseProductsOptions<T> = {}): UseProductsReturn {
  const [products, setProducts] = useState<MappedProduct[]>(() => {
    if (!initialData) return [];
    return initialData.map((item) => normalizeProduct(item, mapItem, config));
  });

  const [loading, setLoading] = useState<boolean>(
    !initialData && autoFetch && (Boolean(endpoint) || Boolean(groupId))
  );
  const [error, setError] = useState<Error | null>(null);
  const [page, setPage] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string>("default");
  const [activeLayout, setActiveLayout] = useState<ProductLayout>(initialLayout);
  
  // Incremental visible item count for loadMore & infinite scroll modes
  const [visibleCount, setVisibleCount] = useState<number>(pageSize > 0 ? pageSize : 12);

  const fetchProducts = useCallback(async () => {
    if (!endpoint && groupId === undefined) return;

    setLoading(true);
    setError(null);

    try {
      let result: MappedProduct[] = [];
      if (endpoint) {
        result = await getProducts<T>(endpoint, { mapItem });
      } else if (groupId !== undefined && config) {
        result = await getProducts<T>(groupId, config);
      }
      setProducts(result.map((item) => normalizeProduct(item, mapItem, config)));
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setLoading(false);
    }
  }, [endpoint, groupId, config, mapItem]);

  useEffect(() => {
    if (autoFetch && (!initialData || initialData.length === 0)) {
      fetchProducts();
    }
  }, [autoFetch, fetchProducts, initialData]);

  // Dynamically extract categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set).sort();
  }, [products]);

  // Dynamically extract tags
  const tags = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (Array.isArray(p.tags)) {
        p.tags.forEach((t) => set.add(t));
      }
    });
    return Array.from(set).sort();
  }, [products]);

  // Toggle tag selection helper
  const toggleTag = useCallback((tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }, []);

  // Filter products by search query, category, and tags
  const filteredProducts = useMemo(() => {
    let result = products;

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter((p: MappedProduct) => {
        const matchTitle = p.title?.toLowerCase().includes(query);
        const matchDesc = p.description?.toLowerCase().includes(query);
        const matchCategory = p.category?.toLowerCase().includes(query);
        const matchTags = p.tags?.some((t) => t.toLowerCase().includes(query));
        return matchTitle || matchDesc || matchCategory || matchTags;
      });
    }

    // Category filter
    if (selectedCategory && selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Tag filter
    if (selectedTags.length > 0) {
      result = result.filter((p) =>
        selectedTags.every((t) => p.tags?.includes(t))
      );
    }

    // Sorting
    if (typeof customSort === "function") {
      result = [...result].sort((a, b) => customSort(a, b, sortBy));
    } else if (sortBy !== "default") {
      result = [...result].sort((a, b) => {
        switch (sortBy) {
          case "title-asc":
            return (a.title || "").localeCompare(b.title || "");
          case "title-desc":
            return (b.title || "").localeCompare(a.title || "");
          case "date-newest": {
            const dateA = new Date(a.date || a.created_at || 0).getTime();
            const dateB = new Date(b.date || b.created_at || 0).getTime();
            return dateB - dateA;
          }
          case "date-oldest": {
            const dateA = new Date(a.date || a.created_at || 0).getTime();
            const dateB = new Date(b.date || b.created_at || 0).getTime();
            return dateA - dateB;
          }
          case "price-asc": {
            const priceA = typeof a.price === "number" ? a.price : parseFloat(String(a.price || 0));
            const priceB = typeof b.price === "number" ? b.price : parseFloat(String(b.price || 0));
            return priceA - priceB;
          }
          case "price-desc": {
            const priceA = typeof a.price === "number" ? a.price : parseFloat(String(a.price || 0));
            const priceB = typeof b.price === "number" ? b.price : parseFloat(String(b.price || 0));
            return priceB - priceA;
          }
          default:
            return 0;
        }
      });
    }

    return result;
  }, [products, searchQuery, selectedCategory, selectedTags, sortBy, customSort]);

  // Total pages calculation for traditional pagination
  const totalPages = useMemo(() => {
    if (!pageSize || pageSize <= 0) return 1;
    return Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  }, [filteredProducts.length, pageSize]);

  // Paginated items for traditional or loadMore/infinite scroll modes
  const paginatedProducts = useMemo(() => {
    if (paginationMode === "loadMore" || paginationMode === "infinite") {
      return filteredProducts.slice(0, visibleCount);
    }
    if (!pageSize || pageSize <= 0) return filteredProducts;
    const startIndex = (page - 1) * pageSize;
    return filteredProducts.slice(startIndex, startIndex + pageSize);
  }, [filteredProducts, page, pageSize, paginationMode, visibleCount]);

  const hasMore = useMemo(() => {
    if (paginationMode === "loadMore" || paginationMode === "infinite") {
      return visibleCount < filteredProducts.length;
    }
    return page < totalPages;
  }, [paginationMode, visibleCount, filteredProducts.length, page, totalPages]);

  const loadMore = useCallback(() => {
    if (pageSize > 0) {
      setVisibleCount((prev) => Math.min(prev + pageSize, filteredProducts.length));
    } else {
      setVisibleCount((prev) => Math.min(prev + 12, filteredProducts.length));
    }
  }, [pageSize, filteredProducts.length]);

  // Reset page and visible count when search query, category, tag, or sort changes
  useEffect(() => {
    setPage(1);
    setVisibleCount(pageSize > 0 ? pageSize : 12);
  }, [searchQuery, selectedCategory, selectedTags, sortBy, pageSize]);

  return {
    products,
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
    setSelectedTags,
    categories,
    tags,
    sortBy,
    setSortBy,
    activeLayout,
    setActiveLayout,
    setPage,
    visibleCount,
    loadMore,
    hasMore,
    refetch: fetchProducts,
  };
}
