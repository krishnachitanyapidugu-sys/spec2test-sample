'use strict';

const path = require('path');
const express = require('express');
const { createCart, addItem, subtotal, total } = require('./cart');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

let cart = createCart();
const view = () => ({ items: cart.lines, subtotal: subtotal(cart), total: total(cart) });

app.get('/api/cart', (req, res) => res.json(view()));

app.post('/api/cart/items', (req, res) => {
  try {
    addItem(cart, req.body.id);
    res.status(201).json(view());
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

// Start from an empty cart (used by tests).
app.post('/api/cart/reset', (req, res) => {
  cart = createCart();
  res.json(view());
});

module.exports = app;
