revoke all on public.category from anon, authenticated;
revoke all on public.products from anon, authenticated;

grant select on public.category to anon, authenticated;
grant select on public.products to anon, authenticated;

create policy "category readable by everyone"
  on public.category for select
  to anon, authenticated
  using (true);

create policy "available products readable by everyone"
  on public.products for select
  to anon, authenticated
  using (is_available = true);
