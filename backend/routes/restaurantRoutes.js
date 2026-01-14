const express = require('express');
const router = express.Router();
const Restaurant = require('../models/Restaurant');

// GET all restaurants
router.get('/', async (req, res) => {
  try {
    const restaurants = await Restaurant.find().sort({ aggregate_rating: -1 });
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET restaurants by location
router.get('/location/:locationId', async (req, res) => {
  try {
    const restaurants = await Restaurant.find({ 
      location_id: parseInt(req.params.locationId) 
    }).sort({ aggregate_rating: -1 });
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET restaurant by ID
router.get('/:id', async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }
    res.json(restaurant);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST - Filter restaurants
router.post('/filter', async (req, res) => {
  try {
    const { location_id, cuisine, min_rating, max_cost, min_cost, sort } = req.body;
    
    let query = {};
    
    // Location filter
    if (location_id) {
      query.location_id = parseInt(location_id);
    }
    
    // Cuisine filter
    if (cuisine && cuisine.length > 0) {
      query.cuisine = { $in: cuisine };
    }
    
    // Rating filter
    if (min_rating) {
      query.aggregate_rating = { $gte: parseFloat(min_rating) };
    }
    
    // Cost filter
    if (min_cost || max_cost) {
      query.cost_for_two = {};
      if (min_cost) query.cost_for_two.$gte = parseInt(min_cost);
      if (max_cost) query.cost_for_two.$lte = parseInt(max_cost);
    }
    
    // Sorting
    let sortOption = {};
    switch (sort) {
      case 'rating':
        sortOption = { aggregate_rating: -1 };
        break;
      case 'cost_low':
        sortOption = { cost_for_two: 1 };
        break;
      case 'cost_high':
        sortOption = { cost_for_two: -1 };
        break;
      default:
        sortOption = { aggregate_rating: -1 };
    }
    
    const restaurants = await Restaurant.find(query).sort(sortOption);
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
