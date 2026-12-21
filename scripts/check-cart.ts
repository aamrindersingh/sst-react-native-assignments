import assert from 'node:assert/strict';

import { addItem, countUnits, decrementItem, removeItem, sumAmount } from '../src/context/cartLogic.ts';
import type { Product } from '../src/types/product.ts';

const make = (id: string, name: string, price: number): Product => ({
  id,
  name,
  image: '',
  category_id: '1',
  quantity: '1 pc',
  price,
});

const notebook = make('1', 'Notebook', 50);
const pen = make('2', 'Pen', 30);
const otherNotebook = make('3', 'Notebook', 50);

let cart = addItem(addItem([], notebook), notebook);
assert.equal(cart.length, 1);
assert.equal(cart[0].count, 2);

cart = addItem(cart, otherNotebook);
assert.equal(cart.length, 2);

cart = addItem(addItem([], notebook), notebook);
cart = addItem(cart, pen);
assert.equal(countUnits(cart), 3);
assert.equal(sumAmount(cart), 130);

cart = decrementItem(cart, '1');
assert.equal(countUnits(cart), 2);
assert.equal(sumAmount(cart), 80);

const before = cart;
assert.deepEqual(decrementItem(cart, 'missing'), before);

let rapid = addItem([], notebook);
for (let i = 0; i < 5; i++) rapid = addItem(rapid, notebook);
assert.equal(rapid[0].count, 6);

cart = decrementItem(decrementItem(cart, '1'), '2');
assert.equal(cart.length, 0);

const frozen = [{ product: notebook, count: 1 }];
Object.freeze(frozen);
Object.freeze(frozen[0]);
addItem(frozen, notebook);
decrementItem(frozen, '1');
assert.equal(frozen[0].count, 1);

assert.equal(addItem([], make('9', 'Broken', Number.NaN)).length, 0);
assert.equal(addItem([], make('9', 'Broken', -5)).length, 0);

const two = [
  { product: make('1', 'A', 80), count: 2 },
  { product: make('2', 'B', 25), count: 3 },
];
assert.equal(countUnits(two), 5);
assert.equal(sumAmount(two), 235);
assert.equal(sumAmount(removeItem(two, '1')), 75);

console.log('cart checks passed');
