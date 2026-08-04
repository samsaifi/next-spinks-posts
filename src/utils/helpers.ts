import {
  Product,
  ProductConfig,
  MappedProduct,
  ItemMapper,
  ColumnsCount,
} from "../types/product";

/**
 * Default configuration constants for Spinks World API.
 */
export const DEFAULT_SPINKS_CONFIG: ProductConfig = {
  api: "https://www.spinksworld.com/cgroup/json",
  imagePath: "https://static.spinksworld.com/uploads/",
  pdfPath: "https://static.spinksworld.com/uploads/",
};

/**
 * Default mapping function for Spinks World API items.
 */
export const spinksWorldMapper = (
  item: Product | any,
  config?: ProductConfig
): MappedProduct => {
  const imageBase = config?.imagePath ?? DEFAULT_SPINKS_CONFIG.imagePath;
  const pdfBase = config?.pdfPath ?? DEFAULT_SPINKS_CONFIG.pdfPath;

  const thumbnail = item.thumbnailname ?? item.image ?? "";
  const filename = item.filename ?? item.pdf ?? "";

  const createdAt = item.created_at || item.date;

  return {
    id: item.id ?? Math.random().toString(36).substring(2, 9),
    title: item.title ?? "",
    description: item.description ?? "",
    image: thumbnail
      ? thumbnail.startsWith("http")
        ? thumbnail
        : `${imageBase}${thumbnail}`
      : undefined,
    pdf: filename
      ? filename.startsWith("http")
        ? filename
        : `${pdfBase}${filename}`
      : undefined,
    link: item.link ?? null,
    status: item.status,
    created_at: createdAt,
    date: createdAt,
    updated_at: item.updated_at,
    category: item.category ?? (item.scata_id ? `Category #${item.scata_id}` : undefined),
    tags: Array.isArray(item.tags)
      ? item.tags
      : typeof item.tags === "string"
      ? item.tags.split(",").map((t: string) => t.trim())
      : undefined,
    price: item.price,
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
    return { id: Math.random().toString(36).substring(2, 9), title: "" };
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

  // If item is already mapped with image, pdf, price or category property and has title
  if (
    typeof item === "object" &&
    item !== null &&
    ("image" in item || "pdf" in item || "category" in item || "price" in item) &&
    "title" in item
  ) {
    return item as MappedProduct;
  }

  // Fallback to Spinks World mapper logic using DEFAULT_SPINKS_CONFIG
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
 * Formats price number or string cleanly.
 */
export function formatPrice(price?: number | string): string {
  if (price === undefined || price === null || price === "") return "";
  if (typeof price === "number") {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(price);
  }
  return String(price);
}

/**
 * Formats date string into readable date format.
 */
export function formatDate(dateString?: string): string {
  if (!dateString) return "";
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return dateString;
  }
}

/**
 * Gets column CSS class based on columns prop count.
 */
export function getColumnsClassName(columns?: ColumnsCount): string {
  if (!columns) return "sp-grid-cols-auto";
  if (typeof columns === "number") {
    return `sp-grid-cols-${columns}`;
  }
  return "sp-grid-cols-custom";
}

/**
 * Utility to join CSS classes cleanly.
 */
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
