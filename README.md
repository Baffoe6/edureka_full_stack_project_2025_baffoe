# Zomato Clone - Food Ordering Application

## Overview
A full-stack food ordering application with location-based restaurant search, filtering, and online ordering capabilities.

## Features
- 🔍 Search restaurants by location
- 🏠 Location-based restaurant suggestions
- 🎯 Advanced filtering (cuisine, cost, rating)
- 📋 Restaurant details with image gallery
- 🍔 Menu browsing and ordering
- 🛒 Shopping cart and order management
- 💳 Secure payment processing

## Tech Stack
- **Frontend**: React.js with React Router
- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **Styling**: CSS3 with responsive design

## Project Structure
```
├── backend/          # Express server and APIs
├── frontend/         # React application
└── README.md         # Project documentation
```

## Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Backend Setup**
```bash
cd backend
npm install
npm start
```

2. **Frontend Setup**
```bash
cd frontend
npm install
npm start
```

The application will run on:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Features Implementation

### 1. Location-based Search
- Dropdown menu with cities, areas, landmarks
- Filter restaurants by selected location

### 2. Filter Options
- Cuisine type selection
- Cost range slider
- Rating filter
- Sort options

### 3. Restaurant Details
- Comprehensive information display
- Image gallery
- User reviews and ratings
- Contact information

### 4. Order Flow
- Menu browsing
- Add to cart
- Order summary
- Billing and shipping details
- Payment processing

## API Endpoints

### Locations
- GET `/api/locations` - Get all locations

### Restaurants
- GET `/api/restaurants` - Get all restaurants
- GET `/api/restaurants/location/:locationId` - Get by location
- GET `/api/restaurants/:id` - Get restaurant details
- GET `/api/restaurants/filter` - Filter restaurants

### Menu
- GET `/api/menu/:restaurantId` - Get restaurant menu

### Orders
- POST `/api/orders` - Create new order
- GET `/api/orders/:userId` - Get user orders

## Development

### Backend Development
The backend uses Express.js with MongoDB for data persistence.

### Frontend Development
The frontend is built with React and uses modern hooks and context API for state management.
