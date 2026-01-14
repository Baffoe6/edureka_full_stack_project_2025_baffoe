# Zomato Clone - Setup & Installation Guide

## Project Structure
```
edureka_fullstuck_project_2025_Baffoe/
├── backend/                 # Node.js Express backend
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API routes
│   ├── server.js           # Main server file
│   ├── seed.js             # Database seed script
│   ├── package.json
│   └── .env
├── frontend/               # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── context/        # Context API
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Prerequisites

Before starting, ensure you have:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (local or MongoDB Atlas) - [Download](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** package manager

## Installation Steps

### 1. Backend Setup

Open a PowerShell terminal and navigate to the backend directory:

```powershell
cd backend
```

Install dependencies:

```powershell
npm install
```

Configure environment variables (the `.env` file is already created):
- `PORT=5000`
- `MONGODB_URI=mongodb://localhost:27017/zomato` (or your MongoDB Atlas URI)

### 2. Start MongoDB

If using local MongoDB:

```powershell
# Start MongoDB service (Windows)
net start MongoDB

# Or if MongoDB is installed without service
mongod --dbpath "C:\data\db"
```

If using MongoDB Atlas, update the `MONGODB_URI` in `.env` with your connection string.

### 3. Seed the Database

Populate the database with sample data:

```powershell
npm run seed
```

You should see:
- ✅ Inserted 6 locations
- ✅ Inserted 6 restaurants
- ✅ Inserted 6 menus

### 4. Start the Backend Server

```powershell
npm start
```

Server should be running on: `http://localhost:5000`

### 5. Frontend Setup

Open a **new PowerShell terminal** and navigate to the frontend directory:

```powershell
cd frontend
```

Install dependencies:

```powershell
npm install
```

### 6. Start the Frontend Development Server

```powershell
npm start
```

Frontend should open automatically at: `http://localhost:3000`

## Testing the Application

### 1. Location Selection
- Click on the location dropdown in the header
- Select a location (e.g., "Connaught Place")
- Restaurants for that location will appear on the homepage

### 2. Browse Restaurants
- View suggested restaurants on the homepage
- Click on any restaurant card to see details

### 3. Filter Restaurants
- Click "Search & Filter" in the header
- Apply filters:
  - Select cuisine types (Italian, Indian, etc.)
  - Set minimum rating
  - Adjust cost range using sliders
  - Sort by rating or cost
- Results update in real-time

### 4. Restaurant Details
- Click "View Gallery" to see restaurant images
- Switch between "Overview" and "Contact" tabs
- View restaurant information, cuisine, popular dishes

### 5. Place an Order
1. Click "Place Online Order" button
2. Browse menu items by category
3. Add items to cart
4. Click "View Order Summary"
5. Review your order and adjust quantities
6. Click "Proceed to Billing"
7. Fill in billing and shipping details
8. Click "Proceed to Payment"
9. Enter card details (use test data):
   - Card Number: `1234 5678 9012 3456`
   - Name: Any name
   - Expiry: Any future date
   - CVV: Any 3 digits
10. Click "Pay" to complete the order
11. View order confirmation in the cart modal

## API Endpoints

### Locations
- `GET /api/locations` - Get all locations

### Restaurants
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/location/:locationId` - Get restaurants by location
- `GET /api/restaurants/:id` - Get restaurant by ID
- `POST /api/restaurants/filter` - Filter restaurants with criteria

### Menu
- `GET /api/menu/:restaurantId` - Get menu for restaurant

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/user/:email` - Get orders by user email
- `GET /api/orders/:id` - Get order by ID

## Features Implemented

✅ **Location-based Search**
- Dropdown with multiple locations
- Filter restaurants by selected location

✅ **Homepage Suggestions**
- Display restaurants based on location
- Show ratings, cost, and popular dishes

✅ **Advanced Filtering**
- Filter by cuisine (multiple selection)
- Filter by minimum rating
- Filter by cost range (slider)
- Sort by rating or cost

✅ **Restaurant Details Page**
- Overview and Contact tabs
- Image gallery
- Restaurant information
- Ratings and reviews count

✅ **Menu & Ordering**
- Browse menu by categories
- Add items to cart
- Real-time cart updates

✅ **Order Flow**
- Order summary with quantity controls
- Billing and shipping forms
- Payment processing (card only)
- Order confirmation

✅ **Cart Management**
- View placed orders
- Order history
- Order details

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check the `MONGODB_URI` in `.env`
- Verify network connectivity for Atlas

### Port Already in Use
```powershell
# Backend (Port 5000)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Frontend (Port 3000)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Cannot Find Module Errors
```powershell
# Clear node_modules and reinstall
Remove-Item -Recurse -Force node_modules
npm install
```

### CORS Errors
- Backend CORS is configured to allow all origins
- Ensure both servers are running
- Check that proxy is set in frontend `package.json`

## Development Tips

### Adding New Restaurants
Edit `backend/seed.js` and run:
```powershell
npm run seed
```

### Modifying Styles
- Component styles are in their respective `.css` files
- Global styles in `frontend/src/index.css` and `App.css`

### Adding New Features
- Backend: Add routes in `backend/routes/`
- Frontend: Add components in `frontend/src/components/`
- Update Context API if needed: `frontend/src/context/AppContext.js`

## Tech Stack

**Backend:**
- Node.js + Express.js
- MongoDB + Mongoose
- CORS & Body-parser

**Frontend:**
- React 18
- React Router v6
- Context API for state management
- Axios for HTTP requests
- CSS3 (No UI framework)

## Project Features Summary

This project demonstrates:
- Full-stack web development
- RESTful API design
- MongoDB database operations
- React component architecture
- State management with Context API
- Responsive UI design
- Form handling and validation
- Modal dialogs and overlays
- Cart and checkout flow
- Payment processing simulation

---

**Developed for Edureka Full Stack Capstone Project 2025**
