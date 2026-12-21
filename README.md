# CampusStore Mobile

React Native (Expo) app for the SST React Native course. One repository, built milestone by milestone. Each milestone has a tag, `assignment-1` to `assignment-20`.

## Run it

```bash
npm install
npx expo start
```

## What is here (milestone 5)

A campus essentials browsing app. Home has a controlled search box and a category grid. Tapping a category opens a dynamic route with a two column `FlatList` of products.

### Navigation flow

```text
root Stack
  (tabs)            Home, Explore
  category/[id]     products for one category
```

An unknown id (for example `/category/999`) shows a "Category not found" view. A real category with no products ("Festival Merch") shows an empty message instead.

### Folder tree

```text
src/
  app/
    _layout.tsx
    (tabs)/_layout.tsx
    (tabs)/index.tsx
    (tabs)/explore.tsx
    category/[id].tsx
  components/
    CategoryCard.tsx
    ProductCard.tsx
  data/
    categories.ts
    products.ts
```

### Types

```ts
type Category = { id: string; name: string; image: string };
type Product = { id: string; categoryId: string; name: string; price: number; quantity: string; image: string };
```

### Test scenarios

| scenario | expected |
| --- | --- |
| tap each of the six categories | correct title and products |
| open `/category/999` | "Category not found", back works |
| open Festival Merch | empty message |
| type spaces in search | no preview |
| type text, press Clear | preview shows then disappears |
| tap ADD | alert with that product's name |

Screenshots go in `docs/screenshots` when taken on a device.
