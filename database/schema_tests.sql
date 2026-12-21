-- each statement below should fail
insert into public.category (name, image) values (null, 'https://example.com/a.jpg');
insert into public.products (name, image, quantity, price, category_id)
values ('bad price', 'https://example.com/a.jpg', '1 pc', -5, 1);
insert into public.products (name, image, quantity, price, category_id)
values ('orphan', 'https://example.com/a.jpg', '1 pc', 10, 9999);
