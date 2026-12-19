const { createCart, addItem, subtotal } = require('../src/cart');

test('subtotal adds price times quantity', () => {
  const cart = addItem(addItem(createCart(), 'pen', 2), 'bag');
  expect(subtotal(cart)).toBe(700);
});
