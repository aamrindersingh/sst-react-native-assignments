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

## Milestone 6: database schema

`database/schema.sql` creates the backend tables in a Supabase (PostgreSQL) project.

- `category`: generated numeric id, unique name, image url, created_at.
- `products`: generated numeric id, name, image, quantity, `price numeric` with a check for non negative values, `category_id` foreign key to `category.id` with `on delete restrict`, plus optional `is_available` and `stock` columns with defaults.
- Relationship: one category has many products. A category that still has products cannot be deleted, and a product cannot point to a category that does not exist.
- Row level security is enabled on both tables and no write policies exist.

`database/schema_tests.sql` holds three statements that are expected to fail (null name, negative price, unknown category).

The app still reads from local arrays at this milestone.

## Milestone 7: seed data and queries

- `database/seed.sql` inserts six categories and sixteen products. Product rows find their category by name (a join on `category.name`), so nothing assumes sequential ids. Both inserts use `on conflict ... do nothing`, so running the file twice does not duplicate rows.
- Bottles, Snacks, Study Gear and Room Essentials have three products each (an odd count, useful for the grid test), Stationery has four, and Festival Merch is left empty on purpose.
- `database/queries.sql` answers the listing questions: all rows, one category, case insensitive search, price under 100 sorted by price, a join with category names, a count per category (the left join keeps the empty category with a zero) and a targeted image update with a `where` on one name.
- Image urls come from picsum.photos and are temporary placeholders.

Query results are listed in `docs/query-results.md`.

## Milestone 8: secured data api

- `database/permissions.sql`: revokes all privileges from `anon` and `authenticated`, grants `select` only, and adds select policies (all categories, only available products). RLS stays enabled.
- `database/verify_permissions.sql`: queries that list the grants, policies and RLS flags.
- `postman/campusstore-api.postman_collection.json`: four read requests and one write request that must be denied. Fill the two collection variables locally; they are empty in the repo.
- `docs/security.md`: why the publishable key is safe in the client and the secret key is not, and the difference between exposure, privileges and policies.

## Milestone 9: live categories on Home

- `utils/supabase.ts` builds the client from `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` (publishable key only). If either is missing the client is `null` and Home shows a readable message instead of crashing. Copy `.env.example` to `.env` to set them; `.env` is ignored by git.
- `Category` moved to `src/types/category.ts`.
- Home fetches `category` once per mount with `useEffect`, selects only `id, name, image`, turns the numeric id into a string, and ignores a late response after unmount. It shows a spinner, an error message or an empty message.

Known limit at this milestone: the category screen still reads the local arrays in `src/data`, whose ids match the seeded database ids (1 to 6). The full switch to live products is milestone 10.
