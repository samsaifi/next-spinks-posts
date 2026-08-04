"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { MappedProduct, ProductConfig, ItemMapper } from "../types/product";
import { getProducts } from "../services/api";

export interface UseProductsOptions<T = any> {
  endpoint?: string;
  groupId?: number;
  config?: ProductConfig;
  initialData?: T[] | MappedProduct[];
  mapItem?: ItemMapper<T, MappedProduct>;
  pageSize?: number;
  autoFetch?: boolean;
}

export interface UseProductsReturn {
  products: MappedProduct[];
  paginatedProducts: MappedProduct[];
  loading: boolean;
  error: Error | null;
  page: number;
  totalPages: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  setPage: (page: number) => void;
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
}: UseProductsOptions<T> = {}): UseProductsReturn {
  const [products, setProducts] = useState<MappedProduct[]>(() => {
    if (!initialData) return [];
    return initialData.map((item) => {
      if (typeof mapItem === "function") {
        return mapItem(item as T);
      }
      return item as MappedProduct;
    });
  });

  const [loading, setLoading] = useState<boolean>(!initialData && autoFetch && (Boolean(endpoint) || Boolean(groupId)));
  const [error, setError] = useState<Error | null>(null);
  const [page, setPage] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>("");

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
      setProducts(result);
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

  // Filter products by search query
  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products;
    const query = searchQuery.toLowerCase();
    return products.filter((p: MappedProduct) => {
      const matchTitle = p.title?.toLowerCase().includes(query);
      const matchDesc = p.description?.toLowerCase().includes(query);
      const matchCategory = p.category?.toLowerCase().includes(query);
      return matchTitle || matchDesc || matchCategory;
    });
  }, [products, searchQuery]);

  // Calculate pagination
  const totalPages = useMemo(() => {
    if (!pageSize || pageSize <= 0) return 1;
    return Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  }, [filteredProducts.length, pageSize]);

  // Sliced items for active page
  const paginatedProducts = useMemo(() => {
    if (!pageSize || pageSize <= 0) return filteredProducts;
    const startIndex = (page - 1) * pageSize;
    return filteredProducts.slice(startIndex, startIndex + pageSize);
  }, [filteredProducts, page, pageSize]);

  // Reset page when searchQuery changes
  useEffect(() => {
    setPage(1);
  }, [searchQuery]);

  return {
    products: filteredProducts,
    paginatedProducts,
    loading,
    error,
    page,
    totalPages,
    searchQuery,
    setSearchQuery,
    setPage,
    refetch: fetchProducts,
  };
}
