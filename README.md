# next-spinks-posts

A powerful, high-performance, and flexible React & Next.js product grid component package designed to display product catalogs, posts, and publications from **any JSON API endpoint** with support for **7 display layouts**, touch-enabled slider/carousel, sortable tables, timeline views, masonry grids, category/tag filtering, dark mode, and customizable card styling.

---

## Features

- ⚡ **Universal API Support**: Accepts any JSON endpoint with custom `mapItem` function.
- 🎨 **7 Display Layouts**:
  1. **Responsive Grid**: 2, 3, 4, or 5 columns.
  2. **List / Row View**: Horizontal cards for dense list views.
  3. **Carousel / Slider View**: Touch/swipe enabled, infinite loop, autoplay, arrow keys, dots.
  4. **Masonry / Pinterest**: Seamless column flow for variable height items.
  5. **Compact View**: Dense product listings.
  6. **Table View**: Accessible table view with sortable columns (Title, Category, Price, Date).
  7. **Timeline View**: Vertical timeline layout for blogs, release notes, or event sequences.
- 🎛️ **Interactive Layout Switcher**: Enable end-user layout toggle buttons with `allowLayoutSwitching`.
- 🔍 **Filtering & Sorting**: Multi-field search, category dropdowns/pills, tag filters, and customizable sorting.
- 📄 **3 Pagination Modes**: Traditional page numbers, "Load More" button, and Infinite Scroll auto-loading.
- 🌙 **Dark Mode & Themeable**: Built-in CSS variables and dark mode support (`theme="dark" | "light" | "auto"`).
- 📱 **Interactive Modal**: Built-in product detail modal for extended product views.
- 🛠️ **TypeScript Powered**: Fully typed with generic parameter support and backward compatibility.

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

### 1. Multi-Layout & Filtering Controls

```tsx
import { ProductGrid } from "next-spinks-posts";
import "next-spinks-posts/styles.css";

export default function CatalogPage() {
  return (
    <ProductGrid
      endpoint="https://www.spinksworld.com/cgroup/json/13"
      layout="grid"
      columns={3}
      allowLayoutSwitching
      availableLayouts={["grid", "list", "slider", "masonry", "table", "timeline"]}
      showSearch
      showCategoryFilter
      showTagFilter
      showSort
      paginationMode="infinite"
      theme="auto"
      mapItem={(item) => ({
        id: item.id,
        title: item.title,
        description: item.description,
        category: `Category ${item.scata_id}`,
        tags: ["featured", "new"],
        price: 99.99,
        image: `https://static.spinksworld.com/uploads/${item.thumbnailname}`,
        pdf: `https://static.spinksworld.com/uploads/${item.filename}`,
      })}
    />
  );
}
```

---

### 2. Carousel / Slider View

```tsx
import { ProductGrid } from "next-spinks-posts";

export default function FeaturedSlider() {
  return (
    <ProductGrid
      endpoint="https://www.spinksworld.com/cgroup/json/13"
      layout="slider"
      sliderConfig={{
        loop: true,
        autoplay: true,
        autoplayInterval: 3000,
        showArrows: true,
        showDots: true,
        slidesPerView: { sm: 1, md: 2, lg: 3 },
        swipeable: true,
        keyboardNav: true,
      }}
    />
  );
}
```

---

### 3. Sortable Table View

```tsx
import { ProductGrid } from "next-spinks-posts";

export default function InventoryTable() {
  return (
    <ProductGrid
      endpoint="https://www.spinksworld.com/cgroup/json/13"
      layout="table"
      showSearch
      showSort
      pageSize={20}
    />
  );
}
```

---

### 4. Vertical Timeline View

```tsx
import { ProductGrid } from "next-spinks-posts";

export default function PublicationTimeline() {
  return (
    <ProductGrid
      endpoint="https://www.spinksworld.com/cgroup/json/13"
      layout="timeline"
      showSort
    />
  );
}
```

---

### 5. Server Components (Next.js App Router `async/await`)

Fetch products directly inside Server Components using `getProducts`:

```tsx
import { getProducts, ProductGrid } from "next-spinks-posts";

export default async function ServerPage() {
  const products = await getProducts("https://www.spinksworld.com/cgroup/json/13", {
    revalidate: 3600,
    mapItem: (item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      image: `https://static.spinksworld.com/uploads/${item.thumbnailname}`,
      pdf: `https://static.spinksworld.com/uploads/${item.filename}`,
    }),
  });

  return <ProductGrid products={products} layout="masonry" columns={4} />;
}
```

---

## API Reference

### `<ProductGrid />` Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `endpoint` | `string` | `undefined` | URL endpoint to fetch JSON data from. |
| `products` | `Array` | `undefined` | Pre-fetched product items array. |
| `layout` | `"grid" \| "list" \| "slider" \| "masonry" \| "compact" \| "table" \| "timeline"` | `"grid"` | Initial display layout. |
| `columns` | `2 \| 3 \| 4 \| 5 \| Object` | `3` | Grid column counts. |
| `allowLayoutSwitching` | `boolean` | `false` | Enables view switcher toolbar buttons. |
| `availableLayouts` | `ProductLayout[]` | `all` | Array of layouts available in view switcher. |
| `aspectRatio` | `"1:1" \| "4:3" \| "16:9" \| "auto"` | `"4:3"` | Card image aspect ratio. |
| `hoverAnimation` | `"zoom" \| "lift" \| "glow" \| "float" \| "none"` | `"lift"` | Hover effect animation. |
| `cardSize` | `"sm" \| "md" \| "lg"` | `"md"` | Card sizing padding and font dimensions. |
| `showSearch` | `boolean` | `false` | Enables search bar input. |
| `showCategoryFilter` | `boolean` | `false` | Enables category dropdown filter. |
| `showTagFilter` | `boolean` | `false` | Enables tag filter pills. |
| `showSort` | `boolean` | `false` | Enables sorting dropdown. |
| `paginationMode` | `"traditional" \| "loadMore" \| "infinite"` | `"traditional"` | Pagination strategy. |
| `sliderConfig` | `SliderConfig` | `{}` | Carousel slider options. |
| `theme` | `"light" \| "dark" \| "auto"` | `"light"` | Component theme. |

---

## License

MIT © Next Spinks Posts
