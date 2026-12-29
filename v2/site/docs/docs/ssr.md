# Server-side rendering and hydration

You can server-render or prerender a page and load individual AgnosticUI controls in the browser. During hydration, React or Vue expects the same markup the server sent. Registering a custom element lets the browser upgrade it, but that step alone doesn't hydrate the framework's markup.

## Choose what to render on the server

- **Public pages:** Keep headings, links, and other content you want indexed in the initial HTML. Use native controls for essential forms and load richer widgets in the browser.
- **SPAs and dashboards:** If the page can wait for JavaScript, consider disabling SSR for that route or the whole app where your framework supports it. For a dashboard alongside public pages, keep the change local to the dashboard.

If a module reads `window` or `customElements` at import time, hiding its output still leaves the server evaluating a static import. Defer the import as well as the render. The examples below assume you've added Select with the CLI. Adjust the paths to your project.

## Shared React example

Save this as `CategoryField.tsx` next to your `components` directory. React calls the lazy loader when it first renders the field. Both examples below delay that render until the browser mounts.

```tsx
import { lazy, Suspense, useState } from "react";

const ReactSelect = lazy(() =>
  import("./components/ag/Select/react/ReactSelect").then((m) => ({
    default: m.ReactSelect,
  })),
);

export const fallback = <p>Loading categories…</p>;

export function CategoryField() {
  const [category, setCategory] = useState("all");

  return (
    <Suspense fallback={fallback}>
      <ReactSelect
        label="Category"
        name="category"
        onChange={(event) => {
          const value = event.detail.value;
          if (typeof value === "string") setCategory(value);
        }}
      >
        <option value="all" selected={category === "all"}>
          All categories
        </option>
        <option value="books" selected={category === "books"}>
          Books
        </option>
      </ReactSelect>
      <p>Current filter: {category}</p>
    </Suspense>
  );
}
```

This tracks the user's selection. The first option matches the initial state. For a multiple select, `event.detail.value` is an array. If a URL controls the filter, use the same initial route data on both sides and test back/forward navigation. Updating the summary state alone won't change the selected option.

## TanStack Start

Use TanStack Router's `ClientOnly` for the field. The same placeholder stays visible while the lazy import resolves.

```tsx
import { ClientOnly } from "@tanstack/react-router";
import { CategoryField, fallback } from "./CategoryField";

export function Filter() {
  return (
    <ClientOnly fallback={fallback}>
      <CategoryField />
    </ClientOnly>
  );
}
```

## Remix and React Router

Start with the fallback on the server and on the first browser render. A React effect switches to the field after hydration.

```tsx
import { useEffect, useState } from "react";
import { CategoryField, fallback } from "./CategoryField";

export function Filter() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return mounted ? <CategoryField /> : fallback;
}
```

## Nuxt

Put the async Vue wrapper in Nuxt's built-in `ClientOnly` default slot. Use the fallback slot for the server HTML.

```vue
<script setup lang="ts">
import { defineAsyncComponent, ref } from "vue";

const VueSelect = defineAsyncComponent(
  () => import("./components/ag/Select/vue/VueSelect.vue"),
);
const category = ref("all");
</script>

<template>
  <ClientOnly>
    <VueSelect
      label="Category"
      name="category"
      @change="(detail) => (category = detail.value)"
    >
      <option value="all" :selected="category === 'all'">All categories</option>
      <option value="books" :selected="category === 'books'">Books</option>
    </VueSelect>
    <template #fallback>
      <p>Loading categories…</p>
    </template>
  </ClientOnly>
</template>
```

## Check the first page load

- Load theme tokens globally and reserve space for the label and control to reduce layout shift. Avoid duplicating the component's internal Shadow DOM in a placeholder.
- For a form that must work before JavaScript loads, keep a labeled native select in the server HTML. A loading message cannot submit a value.
- Hard-refresh a production build with a slow connection. Check the server logs for browser API errors and the console for hydration warnings. Then navigate to the route in the app and verify the selected value and form submission.
