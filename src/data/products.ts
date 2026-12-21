export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

const img = (seed: string) => `https://picsum.photos/seed/${seed}/300/300`;

export const products: Product[] = [
  { id: '1', categoryId: '1', name: 'Ruled Notebook A4', price: 60, quantity: '200 pages', image: img('notebook') },
  { id: '2', categoryId: '1', name: 'Gel Pen Pack', price: 45, quantity: 'Pack of 5', image: img('gelpen') },
  { id: '3', categoryId: '1', name: 'Highlighter Set', price: 90, quantity: '4 colours', image: img('highlighter') },
  { id: '4', categoryId: '2', name: 'Roasted Makhana', price: 55, quantity: '100 g', image: img('makhana') },
  { id: '5', categoryId: '2', name: 'Peanut Chikki', price: 30, quantity: '150 g', image: img('chikki') },
  { id: '6', categoryId: '3', name: 'Foldable Book Stand', price: 249, quantity: '1 piece', image: img('bookstand') },
  { id: '7', categoryId: '3', name: 'Clip-on Reading Lamp', price: 399, quantity: '1 piece', image: img('readinglamp') },
  { id: '8', categoryId: '4', name: 'Steel Bottle', price: 349, quantity: '750 ml', image: img('steelbottle') },
  { id: '9', categoryId: '4', name: 'Sipper Bottle', price: 199, quantity: '500 ml', image: img('sipper') },
  { id: '10', categoryId: '5', name: 'Hanging Laundry Bag', price: 175, quantity: '1 piece', image: img('laundrybag') },
];
