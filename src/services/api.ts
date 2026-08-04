import { ProductConfig, MappedProduct, FetchOptions, ItemMapper } from "../types/product";
import { normalizeProduct } from "../utils/helpers";

/**
 * Flexible API fetcher function.
 * Supports legacy signature: getProducts(groupId: number, config: ProductConfig)
 * And generic signature: getProducts(endpointUrl: string, options?: FetchOptions)
 */
export async function getProducts<T = any>(
  endpointOrGroupId: string | number,
  optionsOrConfig?: FetchOptions<T, MappedProduct> | ProductConfig
): Promise<MappedProduct[]> {
  let url = "";
  let revalidateOption: number | false = 3600;
  let customMapItem: ItemMapper<T, MappedProduct> | undefined;
  let configObj: ProductConfig | undefined;
  let headersObj: Record<string, string> | undefined;
  let cacheOption: RequestCache | undefined;
  let signalObj: AbortSignal | undefined;

  if (typeof endpointOrGroupId === "number") {
    // Legacy Spinks signature: getProducts(groupId, config)
    configObj = optionsOrConfig as ProductConfig;
    if (!configObj || !configObj.api) {
      throw new Error("[next-spinks-posts] Invalid ProductConfig provided for numeric groupId.");
    }
    const cleanApi = configObj.api.endsWith("/") ? configObj.api.slice(0, -1) : configObj.api;
    url = `${cleanApi}/${endpointOrGroupId}`;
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
    throw new Error("[next-spinks-posts] Invalid endpoint or groupId argument provided to getProducts.");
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

    return rawList.map((item, idx) => normalizeProduct(item, customMapItem, configObj));
  } catch (error) {
    console.error(`[next-spinks-posts] Fetch failed for endpoint "${url}":`, error);
    throw error;
  }
}
