# Data API security notes

## Which keys go where

The project url and the publishable key are public by design. They identify the project and carry only the permissions of the `anon` role. The database password and the secret (service role) key bypass row level security, so they never go into the app, the repo, screenshots or Postman exports. This repo only ever reads `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY`, and `.env` is git ignored.

## Three separate layers

1. Table exposure: the `public` schema is exposed through the Data API, so `/rest/v1/category` and `/rest/v1/products` exist.
2. Operation privileges: `permissions.sql` revokes everything from `anon` and `authenticated` and grants only `select`. An insert, update or delete fails with a permission error before any row is looked at.
3. Row policies: row level security stays on. The select policies decide which rows are visible: every category, and only products where `is_available = true`.

## Checks to run

- `database/verify_permissions.sql` lists the grants, the policies and the RLS flag.
- Import `postman/campusstore-api.postman_collection.json`, set `supabase_url` and `publishable_key`, and run the four GET requests.
- Run the PATCH request. It must return an error (401 or 403) and the product price must stay the same.
- Set `is_available = false` on one product in the SQL editor, GET products again (the row disappears), then set it back to true.

Evidence screenshots must hide the key value.
