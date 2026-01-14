const mongoose = require('mongoose');
require('dotenv').config();
const Location = require('./models/Location');
const Restaurant = require('./models/Restaurant');
const Menu = require('./models/Menu');

// Sample data
const locations = [
  { name: 'Connaught Place', city: 'Delhi', city_id: 1, location_id: 1 },
  { name: 'Karol Bagh', city: 'Delhi', city_id: 1, location_id: 2 },
  { name: 'Indiranagar', city: 'Bangalore', city_id: 2, location_id: 3 },
  { name: 'Koramangala', city: 'Bangalore', city_id: 2, location_id: 4 },
  { name: 'Bandra', city: 'Mumbai', city_id: 3, location_id: 5 },
  { name: 'Andheri', city: 'Mumbai', city_id: 3, location_id: 6 }
];

const restaurants = [
  {
    name: 'The Spice Route',
    location_id: 1,
    city: 'Delhi',
    locality: 'Connaught Place',
    address: '123, CP Block, Connaught Place, Delhi',
    cuisine: ['Indian', 'North Indian'],
    aggregate_rating: 4.5,
    rating_text: 'Excellent',
    votes: 1250,
    cost_for_two: 1200,
    phone: '+91-11-12345678',
    cuisines: 'Indian, North Indian, Mughlai',
    popular_dishes: 'Butter Chicken, Dal Makhani, Biryani',
    thumb: ['/images/spice-route-1.jpg', '/images/spice-route-2.jpg']
  },
  {
    name: 'Bella Italia',
    location_id: 1,
    city: 'Delhi',
    locality: 'Connaught Place',
    address: '456, Inner Circle, Connaught Place, Delhi',
    cuisine: ['Italian', 'Continental'],
    aggregate_rating: 4.2,
    rating_text: 'Very Good',
    votes: 980,
    cost_for_two: 1500,
    phone: '+91-11-23456789',
    cuisines: 'Italian, Continental, Pizza',
    popular_dishes: 'Margherita Pizza, Pasta Carbonara, Tiramisu',
    thumb: ['/images/bella-1.jpg', '/images/bella-2.jpg']
  },
  {
    name: 'Sushi Express',
    location_id: 3,
    city: 'Bangalore',
    locality: 'Indiranagar',
    address: '789, 100 Feet Road, Indiranagar, Bangalore',
    cuisine: ['Japanese', 'Asian'],
    aggregate_rating: 4.6,
    rating_text: 'Excellent',
    votes: 1540,
    cost_for_two: 2000,
    phone: '+91-80-34567890',
    cuisines: 'Japanese, Sushi, Asian',
    popular_dishes: 'California Roll, Tempura, Ramen',
    thumb: ['/images/sushi-1.jpg', '/images/sushi-2.jpg']
  },
  {
    name: 'Curry Leaves',
    location_id: 4,
    city: 'Bangalore',
    locality: 'Koramangala',
    address: '321, 5th Block, Koramangala, Bangalore',
    cuisine: ['South Indian', 'Indian'],
    aggregate_rating: 4.3,
    rating_text: 'Very Good',
    votes: 1100,
    cost_for_two: 800,
    phone: '+91-80-45678901',
    cuisines: 'South Indian, Kerala, Coastal',
    popular_dishes: 'Dosa, Idli, Fish Curry',
    thumb: ['/images/curry-1.jpg', '/images/curry-2.jpg']
  },
  {
    name: 'Mumbai Tadka',
    location_id: 5,
    city: 'Mumbai',
    locality: 'Bandra',
    address: '654, Linking Road, Bandra West, Mumbai',
    cuisine: ['Indian', 'Street Food'],
    aggregate_rating: 4.4,
    rating_text: 'Very Good',
    votes: 2300,
    cost_for_two: 600,
    phone: '+91-22-56789012',
    cuisines: 'Indian, Street Food, Chaat',
    popular_dishes: 'Pav Bhaji, Vada Pav, Bhel Puri',
    thumb: ['/images/mumbai-1.jpg', '/images/mumbai-2.jpg']
  },
  {
    name: 'The Burger Joint',
    location_id: 6,
    city: 'Mumbai',
    locality: 'Andheri',
    address: '987, Veera Desai Road, Andheri West, Mumbai',
    cuisine: ['American', 'Fast Food'],
    aggregate_rating: 4.1,
    rating_text: 'Very Good',
    votes: 850,
    cost_for_two: 900,
    phone: '+91-22-67890123',
    cuisines: 'American, Burgers, Fast Food',
    popular_dishes: 'Cheese Burger, Fries, Milkshake',
    thumb: ['/images/burger-1.jpg', '/images/burger-2.jpg']
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('📦 Connected to MongoDB');

    // Clear existing data
    await Location.deleteMany({});
    await Restaurant.deleteMany({});
    await Menu.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert locations
    const insertedLocations = await Location.insertMany(locations);
    console.log(`✅ Inserted ${insertedLocations.length} locations`);

    // Insert restaurants
    const insertedRestaurants = await Restaurant.insertMany(restaurants);
    console.log(`✅ Inserted ${insertedRestaurants.length} restaurants`);

    // Create sample menus for each restaurant
    const menus = insertedRestaurants.map(restaurant => {
      const menuItems = [];
      
      // Generate sample menu items based on cuisine
      if (restaurant.cuisine.includes('Indian') || restaurant.cuisine.includes('North Indian')) {
        menuItems.push(
          { name: 'Butter Chicken', description: 'Creamy tomato-based curry', price: 350, category: 'Main Course', is_veg: false },
          { name: 'Paneer Tikka', description: 'Grilled cottage cheese', price: 280, category: 'Starters', is_veg: true },
          { name: 'Dal Makhani', description: 'Black lentils with butter', price: 220, category: 'Main Course', is_veg: true },
          { name: 'Naan', description: 'Indian flatbread', price: 50, category: 'Breads', is_veg: true }
        );
      }
      
      if (restaurant.cuisine.includes('Italian')) {
        menuItems.push(
          { name: 'Margherita Pizza', description: 'Classic tomato and cheese', price: 450, category: 'Pizza', is_veg: true },
          { name: 'Pasta Carbonara', description: 'Creamy pasta with bacon', price: 380, category: 'Pasta', is_veg: false },
          { name: 'Tiramisu', description: 'Italian dessert', price: 200, category: 'Desserts', is_veg: true }
        );
      }
      
      if (restaurant.cuisine.includes('Japanese')) {
        menuItems.push(
          { name: 'California Roll', description: 'Sushi roll with crab', price: 550, category: 'Sushi', is_veg: false },
          { name: 'Vegetable Tempura', description: 'Deep fried vegetables', price: 320, category: 'Starters', is_veg: true },
          { name: 'Ramen', description: 'Japanese noodle soup', price: 420, category: 'Main Course', is_veg: false }
        );
      }
      
      if (restaurant.cuisine.includes('South Indian')) {
        menuItems.push(
          { name: 'Masala Dosa', description: 'Crispy rice crepe', price: 120, category: 'Main Course', is_veg: true },
          { name: 'Idli Sambar', description: 'Steamed rice cakes', price: 80, category: 'Main Course', is_veg: true },
          { name: 'Filter Coffee', description: 'South Indian coffee', price: 40, category: 'Beverages', is_veg: true }
        );
      }
      
      if (restaurant.cuisine.includes('American')) {
        menuItems.push(
          { name: 'Cheese Burger', description: 'Beef patty with cheese', price: 300, category: 'Burgers', is_veg: false },
          { name: 'French Fries', description: 'Crispy potato fries', price: 120, category: 'Sides', is_veg: true },
          { name: 'Chocolate Milkshake', description: 'Thick chocolate shake', price: 150, category: 'Beverages', is_veg: true }
        );
      }
      
      if (restaurant.cuisine.includes('Street Food')) {
        menuItems.push(
          { name: 'Pav Bhaji', description: 'Spicy vegetable curry with bread', price: 100, category: 'Main Course', is_veg: true },
          { name: 'Vada Pav', description: 'Potato fritter in bread', price: 40, category: 'Snacks', is_veg: true },
          { name: 'Bhel Puri', description: 'Puffed rice snack', price: 60, category: 'Snacks', is_veg: true }
        );
      }
      
      return {
        restaurant_id: restaurant._id,
        items: menuItems
      };
    });

    await Menu.insertMany(menus);
    console.log(`✅ Inserted ${menus.length} menus`);

    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
