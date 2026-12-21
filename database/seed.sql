insert into public.category (name, image) values
  ('Stationery', 'https://picsum.photos/seed/campus-stationery/400/300'),
  ('Snacks', 'https://picsum.photos/seed/campus-snacks/400/300'),
  ('Study Gear', 'https://picsum.photos/seed/campus-studygear/400/300'),
  ('Bottles', 'https://picsum.photos/seed/campus-bottles/400/300'),
  ('Room Essentials', 'https://picsum.photos/seed/campus-room/400/300'),
  ('Festival Merch', 'https://picsum.photos/seed/campus-merch/400/300')
on conflict (name) do nothing;

insert into public.products (name, image, quantity, price, stock, category_id)
select v.name, v.image, v.quantity, v.price, v.stock, c.id
from (values
  ('Ruled Notebook A4', 'https://picsum.photos/seed/notebook/300/300', '200 pages', 60, 120, 'Stationery'),
  ('Gel Pen Pack', 'https://picsum.photos/seed/gelpen/300/300', 'Pack of 5', 45, 200, 'Stationery'),
  ('Highlighter Set', 'https://picsum.photos/seed/highlighter/300/300', '4 colours', 90, 60, 'Stationery'),
  ('Sticky Notes', 'https://picsum.photos/seed/stickynotes/300/300', '300 sheets', 35, 90, 'Stationery'),
  ('Roasted Makhana', 'https://picsum.photos/seed/makhana/300/300', '100 g', 55, 80, 'Snacks'),
  ('Peanut Chikki', 'https://picsum.photos/seed/chikki/300/300', '150 g', 30, 150, 'Snacks'),
  ('Trail Mix', 'https://picsum.photos/seed/trailmix/300/300', '200 g', 120, 40, 'Snacks'),
  ('Foldable Book Stand', 'https://picsum.photos/seed/bookstand/300/300', '1 piece', 249, 25, 'Study Gear'),
  ('Clip-on Reading Lamp', 'https://picsum.photos/seed/readinglamp/300/300', '1 piece', 399, 18, 'Study Gear'),
  ('Scientific Calculator', 'https://picsum.photos/seed/calculator/300/300', '1 piece', 549, 30, 'Study Gear'),
  ('Steel Bottle', 'https://picsum.photos/seed/steelbottle/300/300', '750 ml', 349, 45, 'Bottles'),
  ('Sipper Bottle', 'https://picsum.photos/seed/sipper/300/300', '500 ml', 199, 70, 'Bottles'),
  ('Insulated Flask', 'https://picsum.photos/seed/flask/300/300', '1 litre', 699, 15, 'Bottles'),
  ('Hanging Laundry Bag', 'https://picsum.photos/seed/laundrybag/300/300', '1 piece', 175, 35, 'Room Essentials'),
  ('Door Hook Rack', 'https://picsum.photos/seed/hookrack/300/300', 'Set of 6', 149, 55, 'Room Essentials'),
  ('Study Table Organiser', 'https://picsum.photos/seed/organiser/300/300', '1 piece', 299, 22, 'Room Essentials')
) as v (name, image, quantity, price, stock, category_name)
join public.category c on c.name = v.category_name
on conflict (category_id, name) do nothing;
