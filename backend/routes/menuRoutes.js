const express = require('express');
const router = express.Router();
const Menu = require('../models/Menu');

// GET menu by restaurant ID
router.get('/:restaurantId', async (req, res) => {
  try {
    const menu = await Menu.findOne({ restaurant_id: req.params.restaurantId });
    if (!menu) {
      return res.status(404).json({ error: 'Menu not found' });
    }
    res.json(menu);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST - Create menu for restaurant
router.post('/', async (req, res) => {
  try {
    const menu = new Menu(req.body);
    await menu.save();
    res.status(201).json(menu);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
