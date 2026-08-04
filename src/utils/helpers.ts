import { Product, ProductConfig, MappedProduct, ItemMapper } from "../types/product";

/**
 * Default mapping function for Spinks World API items.
 */
export const spinksWorldMapper = (
  item: Product | any,
  config?: ProductConfig
): MappedProduct => {
  const imageBase = config?.imagePath ?? "https://www.spinksworld.com/uploads/catalogue/thumb/";
  const pdfBase = config?.pdfPath ?? "https://www.spinksworld.com/uploads/catalogue/";

  const thumbnail = item.thumbnailname ?? item.image ?? "";
  const filename = item.filename ?? item.pdf ?? "";

  return {
    id: item.id,
    title: item.title ?? "",
    description: item.description ?? "",
    image: thumbnail ? (thumbnail.startsWith("http") ? thumbnail : `${imageBase}${thumbnail}`) : undefined,
    pdf: filename ? (filename.startsWith("http") ? filename : `${pdfBase}${filename}`) : undefined,
    link: item.link ?? null,
    status: item.status,
    created_at: item.created_at,
    updated_at: item.updated_at,
    category: item.scata_id ? `Category #${item.scata_id}` : undefined,
    seo: {
      title: item.meta_title ?? item.title,
      description: item.meta_des ?? item.description,
    },
    raw: item,
  };
};

/**
 * Normalizes any product item using a custom mapper or default mapper logic.
 */
export function normalizeProduct<T = any>(
  item: T | MappedProduct,
  mapItem?: ItemMapper<T, MappedProduct>,
  config?: ProductConfig
): MappedProduct {
  if (!item) {
    return { id: Math.random(), title: "" };
  }

  // If custom mapItem provided, call it
  if (typeof mapItem === "function") {
    try {
      const mapped = mapItem(item as T);
      return {
        ...mapped,
        raw: mapped.raw ?? item,
      };
    } catch (err) {
      console.warn("[next-spinks-posts] Error in custom mapItem function:", err);
    }
  }

  // Check if item already matches MappedProduct
  if (typeof item === "object" && item !== null && "title" in item) {
    return item as MappedProduct;
  }

  // Fallback to Spinks World mapper logic
  return spinksWorldMapper(item, config);
}

/**
 * Utility to slice array of items into paginated page.
 */
export function paginateItems<T>(items: T[], page: number, pageSize: number): T[] {
  if (!pageSize || pageSize <= 0) return items;
  const startIndex = (page - 1) * pageSize;
  return items.slice(startIndex, startIndex + pageSize);
}

/**
 * Safely truncates text to specified maximum length.
 */
export function truncateText(text?: string, maxLength: number = 150): string {
  if (!text) return "";
  // Strip HTML tags for clean truncation snippet
  const clean = text.replace(/<[^>]*>?/gm, "");
  if (clean.length <= maxLength) return clean;
  return clean.substring(0, maxLength).trim() + "...";
}

/**
 * Utility to join CSS classes cleanly.
 */
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
