# CampusStore Mobile

A React Native (Expo) app for browsing campus essentials, built for the SST React Native course. One repository, one app, grown milestone by milestone. Each milestone has a git tag, `assignment-1` to `assignment-20`.

## Setup

1. Create a Supabase project (a development one).
2. In its SQL editor run, in this order: `database/schema.sql`, `database/seed.sql`, `database/permissions.sql`.
3. For the classroom auth flow, switch email confirmation off in the project's auth settings so signup returns a session.
4. Copy `.env.example` to `.env` and fill in the project url and the **publishable** key. Never use the secret key.
5. `npm install` then `npx expo start`, and open it in Expo Go or an emulator.

Checks that need no device: `npm run typecheck`, `npm run check:cart`, `npm run check:validate`.

## Schema

`category` (one) to `products` (many) through `products.category_id`, with `on delete restrict`. Row level security is on; the `anon` and `authenticated` roles have `select` only (see `database/permissions.sql` and `docs/security.md`).

## Navigation and state

```text
CartProvider (root, in memory)  AuthWatcher (token refresh, clears cart on SIGNED_OUT)
  Stack
    (tabs)          Home (live categories, search preview, floating cart bar)  |  Explore
    category/[id]   live products, stepper, floating cart bar
    cart            rows, remove, clear, totals
    signup          sign up / sign in
    profile         session guard, details, log out
```

## Auth flow

Signup or sign in goes to Supabase Auth. Only a response with a real session counts. The session is stored by AsyncStorage on native and refreshed while the app is active. The profile asks for the session, then confirms the user with `getUser`, and sends a signed out visitor to the form. Log out removes the local session, clears the basket and returns to the form. Guests can browse and use the cart.

## Test matrix

| check | how | result |
| --- | --- | --- |
| TypeScript | `npx tsc --noEmit` | passes |
| cart rules | `npm run check:cart` | passes |
| form validation | `npm run check:validate` | passes |
| app bundles | `npx expo export --platform android` | builds |
| live catalogue, auth, logout, restart, two user isolation, offline, no session signup | needs a Supabase project and a device | not run yet, no credentials were available when this was written |

Nothing in this table is an invented screenshot. Rows marked not run have to be run and recorded by the person who owns the Supabase project.

## Known limitations

- No checkout, orders or payments. The cart is in memory and resets on a cold restart.
- Product images come from picsum.photos placeholders and can fail on a bad network.
- AsyncStorage keeps the session on the device; it is fine for the course, not a hardened token store.
- A client side redirect is only a UX guard. Access to data is enforced by database policies.

## Milestone log

### Milestones 1 to 5: local catalogue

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

## Milestone 10: live product catalogue

The local catalogue files are gone. Every category and product now comes from Supabase.

Architecture:

```text
Home            category list (select id, name, image)
category/[id]   Promise.all of
                  category by id (maybeSingle)
                  products where category_id = id
```

- The category screen refetches when the route id changes, clears stale data first, and ignores responses that arrive after the screen unmounts or the id changes.
- It tells loading, request failure, category not found (including a non numeric id) and a valid empty category apart.
- Ids become strings and `price` becomes a number as soon as rows arrive. `Product` lives in `src/types/product.ts` and uses `category_id`.
- Odd counts get an invisible layout only spacer so the last card keeps its width. The spacer is never counted in the header and never comes from the database.
- ADD is still a product specific alert.

Setup:

1. Create a Supabase project and run `database/schema.sql`, `database/seed.sql` and `database/permissions.sql` in the SQL editor.
2. Copy `.env.example` to `.env` and fill in the project url and the publishable key.
3. `npm install` then `npx expo start`.

Security: only the publishable key is used in the app. The tables are read only for `anon`, see `docs/security.md`.

Test scenarios: open every category, open `/category/999` (not found), open Festival Merch (empty), change a product name in the table editor and reopen its category, switch categories quickly and press Back, run the app with an empty `.env` (readable error). External image hosts can fail on a bad network; the card keeps its grey placeholder in that case.

## Milestone 11: shared cart foundation

- `src/types/cart.ts`: `CartItem = { product, count }`. `count` is how many the shopper picked; `quantity` on the product is the pack size (for example "500 ml"). They are different things.
- `src/context/CartContext.tsx`: `CartProvider` and `useCart`. The provider wraps the root Stack once in `src/app/_layout.tsx`, so the basket survives navigation. A provider placed inside a screen would reset every time that screen unmounted.
- `addToCart` uses a functional `setCartItems` update: if a row with the same product id exists it is copied with `count + 1`, otherwise a new row is appended. Nothing is mutated. Identity is the product id, not the name.
- `getProductCount(id)` reads the count for one product.
- ADD on `ProductCard` now calls `addToCart`. A temporary "Cart test count" on Home shows the total units.

## Milestone 12: quantity selector

- `ProductCard` shows ADD when the product's count is zero, and minus, count, plus otherwise. The count comes straight from `getProductCount`; the card keeps no count of its own.
- `decrementQuantity(id)` lowers the count by one and filters out any row that reaches zero, so no zero count rows linger. An unknown id changes nothing.
- All updates are functional (`setCartItems(current => ...)`), so five quick taps on plus give six, not two or three.
- The buttons carry accessibility labels with the product name.

## Milestone 13: floating cart summary

- `totalItems` and `totalAmount` are computed with `reduce` on every render of the provider and are never stored in their own state, so they cannot drift away from the rows. Two units of one product count as two items but one cart row.
- `FloatingCartBar` shows the item count, the amount with two decimals and a View Cart button. It renders nothing when the cart is empty.
- The bar is mounted on Home and on the category screen. Both lists add bottom padding (`CART_BAR_SPACE`) while the bar is visible, so the last product stays reachable.
- View Cart opens `/cart`, a placeholder until the next milestone. Back keeps the basket because the provider sits above all routes.

Manual check: two 50 rupee notebooks and one 30 rupee pen show 3 items and 130.00. Removing one notebook shows 2 items and 80.00. Removing everything hides the bar.

## Milestone 14: cart screen

- `/cart` is a `FlatList` of cart rows keyed by product id. Each row (`CartRow`) shows the image, name, pack size, unit price, count and line total, with plus, minus and Remove.
- The provider now also has `removeFromCart(id)` and `clearCart()`. Rows get their callbacks from the screen, but the logic lives in the provider only.
- Clear cart asks for confirmation. Cancel changes nothing.
- The footer shows total units and total amount, both derived in the provider from the same rows.
- An empty cart shows a friendly message and a Start Shopping button, with no total or footer.
- Catalogue cards, the floating bar and the cart screen all read the same context, so they agree after Back.

## Milestone 15: hardened shopping flow

State shape: one provider above all routes holds `cartItems: { product, count }[]`. Everything else is derived on read.

| action | contract |
| --- | --- |
| `addToCart(product)` | adds a row or bumps `count`; ignores a product whose price is not a finite number at or above zero |
| `decrementQuantity(id)` | lowers `count`, drops the row at zero, unknown id is a no op |
| `removeFromCart(id)` | drops the row whatever the count |
| `clearCart()` | empties the basket |
| `totalItems`, `totalAmount` | `reduce` over the rows, never stored |

`count` is how many the shopper picked. `quantity` on a product is its pack size. The cart is plain React state, so a cold restart empties it. Persisting it is a later topic and no catalogue rows are ever changed by cart actions.

The cart rules live in `src/context/cartLogic.ts` as pure functions and the provider calls them. That made them testable without a device: `npm run check:cart` runs `scripts/check-cart.ts`, which asserts the acceptance cases (same product twice, same name with a different id, 3 items for 130, 2 items for 80, five fast adds giving 6, unknown id decrement, removal at zero, no mutation of frozen input, the 235 example).

Bug found while writing the checks: nothing stopped a product with a missing or negative price from entering the cart and making the total `NaN`. `addItem` now rejects those.

Regression matrix:

| flow | result |
| --- | --- |
| add from two categories, compare card, bar, cart rows | check on device: all four should show the same count and total |
| empty the cart, add again | check on device: bar hides then returns |
| valid empty category versus failed request | check on device: separate messages |
| odd and even product counts | check on device: cards keep equal width |
| `npx tsc --noEmit` | clean |
| `npm run check:cart` | passes |

Accessibility: every stepper and remove control has a label with the product name, lists use product ids as keys and the bar reserves space above the last item.

## Milestone 16: signup and sign in form

`src/app/signup.tsx` has a Sign up / Sign in switch.

| mode | fields |
| --- | --- |
| sign up | full name, email, password, confirm password |
| sign in | email, password |

- Controlled inputs, masked password fields, email keyboard, no auto capitalization on email, a scrollable keyboard aware layout.
- Rules live in `src/auth/validate.ts` as one pure function. Sign up needs a name, a valid email, a password of at least 8 characters and a matching confirmation. Sign in needs an email and a password. Name and email are trimmed; passwords are never trimmed or changed.
- Switching modes clears both password fields, the errors and any message.
- A valid submit shows a plain local message. It does not claim anyone is signed in.
- Home has an Account link that opens the form. Back returns.
- `npm run check:validate` runs the boundary cases (empty and malformed email, 7 versus 8 character passwords, mismatch, sign in without confirmation, passwords with spaces).

## Milestone 17: Supabase Auth

- Sign up calls `supabase.auth.signUp` with the email, the password and `options.data.full_name`. Sign in calls `signInWithPassword`. Passwords are never written to any table of ours.
- The client from `utils/supabase.ts` is reused. If it is missing (no env values) the form shows a readable message.
- While a request runs the button is disabled and shows a spinner, and a second press returns early, so a double tap cannot send two requests. Network failures are caught and shown as a short message. Passwords are cleared after a successful response.
- Only a response that contains a real `session` counts as signed in. If signup returns a user but no session (email confirmation switched on) the form says so and stays put. Use a development project with email confirmation off for the classroom flow.
- A real session sends the user to `/profile` with `router.replace`. The profile is a placeholder until the next milestone.
- Nothing logs tokens or passwords.

## Milestone 18: protected profile

- The Account link on Home now opens `/profile`.
- The screen shows a loading state first, with no private details. Then it calls `getSession`. No session means `router.replace('/signup')`. With a session it calls `getUser` so the details come from the server, not from stale local data.
- It shows the full name from `user_metadata.full_name` (with a fallback), the email, initials and the creation date (with a fallback). Metadata is for display only; it is not used for any permission decision, because a user can edit their own metadata.
- Four failure states: missing configuration, network error (Retry), expired or invalid session (Sign in), and signed out (redirect). Old user data is never shown after a failure, since state is reset to loading on each attempt.
- The effect has a cleanup flag, so nothing updates after the screen unmounts.
- Client side redirects are a UX guard. Real protection for data comes from database policies.

## Milestone 19: session persistence and logout

- `utils/supabase.ts` now passes AsyncStorage as the auth storage on native, with `persistSession` and `autoRefreshToken` on. On web the SDK default is used.
- `AuthWatcher` (mounted once in the root layout) starts token refresh when the app is active and stops it in the background, and removes its AppState listener on cleanup. No raw tokens or passwords are written anywhere else.
- Log out on the profile calls `signOut({ scope: 'local' })`. The button is disabled during the request, an error is shown if it fails, and only a success redirects to `/signup`.
- `AuthWatcher` also listens for the `SIGNED_OUT` auth event and clears the in memory basket, so the next shopper never sees the previous one's items.
- The profile re-checks the session every time it gains focus, so Back or a deep link after logout lands on the sign in form instead of old data.
- Guests can still browse the catalogue and use the cart.
- Whether someone is signed in is never kept in a stored boolean; the auth client owns the session and `getUser` confirms it.

Session persistence and cart persistence are different things. The session survives a restart through AsyncStorage; the cart does not. AsyncStorage is a classroom setup and not a complete production answer for storing tokens (a secure store would be the next step).
