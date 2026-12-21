export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  { id: '1', name: 'Stationery', image: 'https://picsum.photos/seed/campus-stationery/400/300' },
  { id: '2', name: 'Snacks', image: 'https://picsum.photos/seed/campus-snacks/400/300' },
  { id: '3', name: 'Study Gear', image: 'https://picsum.photos/seed/campus-studygear/400/300' },
  { id: '4', name: 'Bottles', image: 'https://picsum.photos/seed/campus-bottles/400/300' },
  { id: '5', name: 'Room Essentials', image: 'https://picsum.photos/seed/campus-room/400/300' },
  { id: '6', name: 'Festival Merch', image: 'https://picsum.photos/seed/campus-merch/400/300' },
];
