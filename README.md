# next-spinks-posts

A powerful, high-performance, and flexible React & Next.js product grid component package designed to display product catalogs, posts, and publications from **any JSON API endpoint** using customizable mapping functions.

---

## Features

- ⚡ **Universal API Support**: Accepts any JSON endpoint with custom `mapItem` function.
- 🎨 **Modern Design**: Responsive grid layout with hover animations, detail modals, and PDF download triggers.
- 🚀 **Next.js & SSR Ready**: Compatible with Next.js 13/14 App Router, Server Components (`getProducts`), and Client Components.
- 🔍 **Client-Side Search & Pagination**: Built-in search filtering and responsive pagination.
- 📱 **Interactive Modal**: Built-in product detail modal for extended product views.
- 🛠️ **TypeScript Powered**: Fully typed with generic parameter support.

---

## Installation

```bash
npm install next-spinks-posts
# or
yarn add next-spinks-posts
# or
pnpm add next-spinks-posts
```

Include styles in your `_app.tsx`, `layout.tsx`, or global CSS:

```tsx
import "next-spinks-posts/styles.css";
```

---

## Usage Examples

### 1. Generic JSON API with Custom `mapItem` Mapping (Recommended)

Pass any API endpoint and map raw API objects to standard product fields (`id`, `title`, `description`, `image`, `pdf`, `seo`, etc.):

```tsx
import { ProductGrid } from "next-spinks-posts";
import "next-spinks-posts/styles.css";

export default function CatalogPage() {
  return (
    <ProductGrid
      endpoint="https://www.spinksworld.com/cgroup/json/13"
      showSearch
      pageSize={12}
      mapItem={(item) => ({
        id: item.id,
        title: item.title,
        description: item.description,
        image: `https://www.spinksworld.com/uploads/catalogue/thumb/${item.thumbnailname}`,
        pdf: `https://www.spinksworld.com/uploads/catalogue/${item.filename}`,
        seo: {
          title: item.meta_title,
          description: item.meta_des,
        },
      })}
    />
  );
}
```

---

### 2. Legacy Spinks World Config Usage

If using Spinks World legacy parameters:

```tsx
import { ProductGrid } from "next-spinks-posts";

export default function Page() {
  return (
    <ProductGrid
      groupId={13}
      config={{
        api: "https://www.spinksworld.com/cgroup/json",
        imagePath: "https://www.spinksworld.com/uploads/catalogue/thumb/",
        pdfPath: "https://www.spinksworld.com/uploads/catalogue/",
      }}
    />
  );
}
```

---

### 3. Server Components (Next.js App Router `async/await`)

Fetch products directly inside Server Components using `getProducts`:

```tsx
import { getProducts, ProductGrid } from "next-spinks-posts";

export default async function ServerPage() {
  const products = await getProducts("https://www.spinksworld.com/cgroup/json/13", {
    revalidate: 3600, // Revalidate cache every hour
    mapItem: (item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      image: `https://www.spinksworld.com/uploads/catalogue/thumb/${item.thumbnailname}`,
      pdf: `https://www.spinksworld.com/uploads/catalogue/${item.filename}`,
    }),
  });

  return <ProductGrid products={products} />;
}
```

---

### 4. Custom Client Hook (`useProducts`)

For advanced custom UI layouts:

```tsx
"use client";

import { useProducts, ProductCard } from "next-spinks-posts";

export function CustomProductList() {
  const { paginatedProducts, loading, searchQuery, setSearchQuery } = useProducts({
    endpoint: "https://api.example.com/products",
    mapItem: (item) => ({
      id: item.id,
      title: item.name,
      image: item.cover_url,
    }),
    pageSize: 8,
  });

  if (loading) return <div>Loading products...</div>;

  return (
    <div>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Filter..."
      />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
        {paginatedProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
```

---

## API Reference

### `<ProductGrid />` Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `endpoint` | `string` | `undefined` | URL endpoint to fetch JSON data from. |
| `products` | `Array` | `undefined` | Pre-fetched product items array. |
| `mapItem` | `(item: T) => MappedProduct` | `spinksWorldMapper` | Transform raw item into `MappedProduct`. |
| `groupId` | `number` | `undefined` | Legacy Spinks World category group ID. |
| `config` | `ProductConfig` | `undefined` | Legacy Spinks World API configuration. |
| `pageSize` | `number` | `12` | Items per page for client-side pagination. |
| `showSearch` | `boolean` | `false` | Enables client-side search input bar. |
| `searchPlaceholder` | `string` | `"Search products..."` | Search input placeholder. |
| `renderCard` | `(product, idx) => ReactNode` | `undefined` | Custom card render override. |
| `renderEmpty` | `ReactNode` | `undefined` | Custom empty state element. |

---

## License

MIT © Next Spinks Posts
