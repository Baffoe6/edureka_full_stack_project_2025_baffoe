const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  location_id: {
    type: Number,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  locality: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  cuisine: [{
    type: String,
    required: true
  }],
  aggregate_rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  rating_text: {
    type: String,
    enum: ['Excellent', 'Very Good', 'Good', 'Average', 'Poor', 'Not rated'],
    default: 'Not rated'
  },
  votes: {
    type: Number,
    default: 0
  },
  cost_for_two: {
    type: Number,
    required: true
  },
  phone: {
    type: String
  },
  image: {
    type: String,
    default: '/images/default-restaurant.jpg'
  },
  thumb: [{
    type: String
  }],
  mealtype: [{
    type: String
  }],
  cuisines: {
    type: String
  },
  popular_dishes: {
    type: String
  }
}, {
  timestamps: true
});

// Index for filtering and searching
restaurantSchema.index({ location_id: 1, cuisine: 1, aggregate_rating: -1 });

module.exports = mongoose.model('Restaurant', restaurantSchema);
