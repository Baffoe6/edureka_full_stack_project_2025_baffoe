const mongoose = require('mongoose');

const locationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  city: {
    type: String,
    required: true
  },
  city_id: {
    type: Number,
    required: true
  },
  location_id: {
    type: Number,
    required: true,
    unique: true
  },
  country_name: {
    type: String,
    default: 'India'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Location', locationSchema);
