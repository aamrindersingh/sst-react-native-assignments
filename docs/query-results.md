# Query results

Expected output when `schema.sql` and `seed.sql` have been run once on an empty project.

| query | result |
| --- | --- |
| count per category | Stationery 4, Snacks 3, Study Gear 3, Bottles 3, Room Essentials 3, Festival Merch 0 |
| products below 100, cheapest first | Peanut Chikki 30, Sticky Notes 35, Gel Pen Pack 45, Roasted Makhana 55, Ruled Notebook A4 60, Highlighter Set 90 |
| name contains "pen" | Gel Pen Pack |
| targeted update | one row changed, the Ruled Notebook A4 image |
