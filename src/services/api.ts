import { ProductConfig, MappedProduct, FetchOptions, ItemMapper } from "../types/product";
import { normalizeProduct, DEFAULT_SPINKS_CONFIG } from "../utils/helpers";

/**
 * Flexible API fetcher function.
 * Supports:
 * - getProducts(13) -> fetches https://www.spinksworld.com/cgroup/json/13
 * - getProducts("13") -> fetches https://www.spinksworld.com/cgroup/json/13
 * - getProducts("https://example.com/api", options)
 */
export async function getProducts<T = any>(
  endpointOrGroupId: string | number,
  optionsOrConfig?: FetchOptions<T, MappedProduct> | ProductConfig
): Promise<MappedProduct[]> {
  let url = "";
  let revalidateOption: number | false = 3600;
  let customMapItem: ItemMapper<T, MappedProduct> | undefined;
  let configObj: ProductConfig = DEFAULT_SPINKS_CONFIG;
  let headersObj: Record<string, string> | undefined;
  let cacheOption: RequestCache | undefined;
  let signalObj: AbortSignal | undefined;

  const isNumericString = typeof endpointOrGroupId === "string" && /^\d+$/.test(endpointOrGroupId);

  if (typeof endpointOrGroupId === "number" || isNumericString) {
    const groupIdNum = endpointOrGroupId;
    if (optionsOrConfig && "api" in optionsOrConfig) {
      configObj = optionsOrConfig as ProductConfig;
    }
    const cleanApi = configObj.api.endsWith("/") ? configObj.api.slice(0, -1) : configObj.api;
    url = `${cleanApi}/${groupIdNum}`;
  } else if (typeof endpointOrGroupId === "string") {
    url = endpointOrGroupId;
    if (optionsOrConfig) {
      if ("api" in optionsOrConfig) {
        configObj = optionsOrConfig as ProductConfig;
      } else {
        const opts = optionsOrConfig as FetchOptions<T, MappedProduct>;
        if (opts.revalidate !== undefined) revalidateOption = opts.revalidate;
        if (opts.mapItem) customMapItem = opts.mapItem;
        if (opts.headers) headersObj = opts.headers;
        if (opts.cache) cacheOption = opts.cache;
        if (opts.signal) signalObj = opts.signal;
      }
    }
  } else {
    throw new Error("[next-spinks-posts] Invalid endpoint or catalogGroupId argument provided to getProducts.");
  }

  const fetchInit: RequestInit & { next?: { revalidate?: number | false } } = {};

  if (headersObj) fetchInit.headers = headersObj;
  if (cacheOption) fetchInit.cache = cacheOption;
  if (signalObj) fetchInit.signal = signalObj;

  if (revalidateOption !== false) {
    fetchInit.next = { revalidate: revalidateOption };
  }

  try {
    const res = await fetch(url, fetchInit);

    if (!res.ok) {
      throw new Error(`[next-spinks-posts] API error ${res.status}: ${res.statusText}`);
    }

    const data = await res.json();
    const rawList: T[] = Array.isArray(data) ? data : data.products || data.data || [];

    return rawList.map((item) => normalizeProduct(item, customMapItem, configObj));
  } catch (error) {
    console.error(`[next-spinks-posts] Fetch failed for endpoint "${url}":`, error);
    throw error;
  }
}
