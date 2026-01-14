# 🍕 Zomato Clone - Full Stack Food Ordering Application

## 📋 Project Overview

A complete food ordering application built with the MERN stack (MongoDB, Express, React, Node.js) that replicates core Zomato functionality. Users can search for restaurants by location, filter by various criteria, view detailed restaurant information, browse menus, and place orders online.

## ✨ Key Features Implemented

### 1. 📍 Location-Based Search
- Dropdown menu with multiple locations (cities, areas, landmarks)
- Dynamic restaurant filtering based on selected location
- Automatic suggestions for the selected area

### 2. 🏠 Homepage Restaurant Suggestions
- Display restaurants based on popularity and ratings
- Show key information: cuisine, cost, location, ratings
- Visual rating badges with color coding
- Popular dishes for each restaurant

### 3. 🔍 Advanced Filter Page
- **Cuisine Filter**: Multiple selection checkboxes
- **Rating Filter**: Minimum rating selector (3, 3.5, 4, 4.5 stars)
- **Cost Range**: Dual slider for price filtering (₹0 - ₹5000)
- **Sort Options**: By rating, cost (low-high, high-low)
- Real-time results update
- Clear all filters option

### 4. 🍽️ Restaurant Details Page
- **Two Tabs**: Overview and Contact information
- High-quality hero image with overlay
- Rating statistics with vote counts
- Cost for two information
- Popular dishes section
- Full address and phone number

### 5. 🖼️ Image Gallery
- View multiple restaurant images
- Food dishes, interior, and ambiance photos
- Responsive grid layout
- Modal overlay display

### 6. 🍔 Menu Browsing
- Items organized by category (Starters, Main Course, Desserts, etc.)
- Vegetarian/Non-vegetarian indicators
- Item descriptions and prices
- Add to cart functionality
- Real-time quantity tracking

### 7. 🛒 Order Management
- **Order Summary**: Review items and quantities
- Quantity adjustment controls
- Price breakdown (subtotal, tax, delivery fee)
- Grand total calculation

### 8. 💳 Billing & Shipping
- Personal information form (name, email)
- Separate billing and shipping addresses
- "Same as billing" checkbox option
- Form validation

### 9. 💰 Payment Processing
- Credit/Debit card selection
- Secure card information entry
- Card number formatting
- Expiry date and CVV validation
- Payment confirmation

### 10. 📦 Order Confirmation
- Success confirmation modal
- Order ID generation
- Complete order summary
- Delivery address confirmation
- Payment method details
- Continue shopping option

### 11. 🚫 No Results Handling
- User-friendly "No results found" screen
- Suggestions to modify filters
- Clear call-to-action buttons

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Middleware**: CORS, Body-parser

### Frontend
- **Library**: React 18
- **Routing**: React Router v6
- **State Management**: Context API
- **HTTP Client**: Axios
- **Styling**: Pure CSS3 (responsive, no frameworks)

## 📁 Project Structure

```
├── backend/
│   ├── models/
│   │   ├── Location.js       # Location schema
│   │   ├── Restaurant.js     # Restaurant schema
│   │   ├── Menu.js           # Menu schema
│   │   └── Order.js          # Order schema
│   ├── routes/
│   │   ├── locationRoutes.js
│   │   ├── restaurantRoutes.js
│   │   ├── menuRoutes.js
│   │   └── orderRoutes.js
│   ├── server.js             # Express server
│   ├── seed.js               # Database seeder
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header/
│   │   │   ├── MenuModal/
│   │   │   ├── ImageGallery/
│   │   │   ├── OrderSummary/
│   │   │   ├── BillingModal/
│   │   │   ├── PaymentModal/
│   │   │   └── CartModal/
│   │   ├── pages/
│   │   │   ├── Home/
│   │   │   ├── Filter/
│   │   │   └── Details/
│   │   ├── context/
│   │   │   └── AppContext.js  # Global state
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── README.md
├── SETUP_GUIDE.md
├── start.bat                  # Quick start script
└── .gitignore
```

## 🚀 Quick Start

### Option 1: Using the Batch Script (Recommended for Windows)

Double-click `start.bat` in the project root directory. This will:
1. Install dependencies for both frontend and backend
2. Seed the database with sample data
3. Start both servers automatically

### Option 2: Manual Setup

#### Backend
```powershell
cd backend
npm install
npm run seed    # Seed database
npm start       # Start on port 5000
```

#### Frontend
```powershell
cd frontend
npm install
npm start       # Start on port 3000
```

### Prerequisites
- Node.js v14+ installed
- MongoDB running (local or Atlas)
- Ports 3000 and 5000 available

## 📊 Sample Data

The seed script populates the database with:
- **6 Locations**: Delhi, Bangalore, Mumbai areas
- **6 Restaurants**: Various cuisines (Indian, Italian, Japanese, etc.)
- **30+ Menu Items**: Categorized by type
- Sample ratings, reviews, and pricing

## 🎯 User Flow

1. **Select Location** → Choose from dropdown in header
2. **Browse Restaurants** → View suggestions on homepage
3. **Apply Filters** → Navigate to filter page for advanced search
4. **View Details** → Click restaurant for full information
5. **Browse Menu** → Click "Place Online Order"
6. **Add to Cart** → Select items and quantities
7. **Review Order** → Check order summary
8. **Enter Details** → Fill billing/shipping information
9. **Make Payment** → Complete payment with card
10. **Confirmation** → View order success and details

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/locations` | Get all locations |
| GET | `/api/restaurants` | Get all restaurants |
| GET | `/api/restaurants/location/:id` | Get by location |
| GET | `/api/restaurants/:id` | Get specific restaurant |
| POST | `/api/restaurants/filter` | Filter with criteria |
| GET | `/api/menu/:restaurantId` | Get restaurant menu |
| POST | `/api/orders` | Create new order |
| GET | `/api/orders/user/:email` | Get user orders |

## 🎨 Design Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Color Scheme**: Red (#e23744) as primary, professional grays
- **Typography**: Clean, readable font hierarchy
- **Animations**: Smooth transitions and hover effects
- **Modals**: Overlay dialogs for better UX
- **Form Validation**: Real-time input validation
- **Loading States**: User feedback during data fetching

## ✅ Requirements Checklist

- ✅ Location dropdown search
- ✅ Restaurant suggestions by location
- ✅ Advanced filtering (cuisine, cost, rating, sort)
- ✅ No results found screen
- ✅ Restaurant details with tabs
- ✅ Image gallery
- ✅ Menu pop-up window
- ✅ Order summary screen
- ✅ Billing and shipping form
- ✅ Payment processing
- ✅ Cart/Order confirmation window

## 🔒 Security Notes

- This is a demonstration project
- Card payments are simulated (no real transactions)
- No actual payment gateway integration
- Passwords and sensitive data should be hashed in production

## 📝 Future Enhancements

- User authentication and accounts
- Order tracking and history
- Restaurant reviews and ratings submission
- Favorite restaurants
- Multiple payment methods
- Delivery time estimation
- Order notifications
- Admin dashboard for restaurants

## 👨‍💻 Development

This project was developed as part of the Edureka Full Stack Developer Capstone Project 2025, demonstrating proficiency in:

- Full-stack JavaScript development
- RESTful API design
- MongoDB database design
- React component architecture
- State management patterns
- Form handling and validation
- Responsive UI/UX design

---

**For detailed setup instructions, see [SETUP_GUIDE.md](SETUP_GUIDE.md)**

**For questions or issues, check the troubleshooting section in the setup guide.**
