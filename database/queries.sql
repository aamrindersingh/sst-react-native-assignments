select * from public.category order by id;
select * from public.products order by id;

select p.* from public.products p
join public.category c on c.id = p.category_id
where c.name = 'Snacks';

select * from public.products where name ilike '%pen%';

select name, price from public.products where price < 100 order by price asc;

select p.name as product, c.name as category, p.price
from public.products p
join public.category c on c.id = p.category_id
order by c.name, p.name;

select c.name as category, count(p.id) as total_products
from public.category c
left join public.products p on p.category_id = c.id
group by c.id, c.name
order by c.name;

update public.products
set image = 'https://picsum.photos/seed/notebook-v2/300/300'
where name = 'Ruled Notebook A4';

select id, name, image from public.products where name = 'Ruled Notebook A4';
