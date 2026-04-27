const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// POST /api/items — Create a new item
router.post('/', async (req, res) => {
  try {
    const { name, price, description, quantity } = req.body;
    const newItem = new Item({ name, price, description, quantity });
    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (err) {
    res.status(400).json({ error: err.message });git push -u origin main
  }
});

// GET /api/items — Get all items
router.get('/', async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
