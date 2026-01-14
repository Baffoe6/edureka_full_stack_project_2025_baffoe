const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  price: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  image: {
    type: String
  },
  is_veg: {
    type: Boolean,
    default: true
  },
  is_available: {
    type: Boolean,
    default: true
  }
});

const menuSchema = new mongoose.Schema({
  restaurant_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: true
  },
  items: [menuItemSchema]
}, {
  timestamps: true
});

module.exports = mongoose.model('Menu', menuSchema);
