'use strict';

const PRODUCTS = {
  pen: { name: 'Pen', price: 100 },
  bag: { name: 'Bag', price: 500 },
};

const createCart = () => ({ lines: [] });

function addItem(cart, id, qty = 1) {
  const product = PRODUCTS[id];
  if (!product) throw new Error(`Unknown product: ${id}`);
  const line = cart.lines.find((l) => l.id === id);
  if (line) line.qty += qty;
  else cart.lines.push({ id, ...product, qty });
  return cart;
}

const subtotal = (cart) => cart.lines.reduce((sum, l) => sum + l.price * l.qty, 0);

module.exports = { PRODUCTS, createCart, addItem, subtotal };
