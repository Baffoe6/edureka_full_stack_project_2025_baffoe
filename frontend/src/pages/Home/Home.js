import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import axios from 'axios';
import './Home.css';

const Home = () => {
  const { selectedLocation } = useContext(AppContext);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedLocation) {
      fetchRestaurantsByLocation();
    }
  }, [selectedLocation]);

  const fetchRestaurantsByLocation = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`/api/restaurants/location/${selectedLocation.location_id}`);
      setRestaurants(response.data);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRatingClass = (rating) => {
    if (rating >= 4.5) return 'excellent';
    if (rating >= 4.0) return 'very-good';
    if (rating >= 3.5) return 'good';
    if (rating >= 3.0) return 'average';
    return 'poor';
  };

  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Find the best restaurants near you</h1>
          <p className="hero-subtitle">
            Discover great places to eat and order your favorite food
          </p>
        </div>
      </div>

      <div className="container">
        {!selectedLocation ? (
          <div className="select-location-message">
            <div className="message-icon">📍</div>
            <h2>Please select a location</h2>
            <p>Choose a location from the dropdown to see restaurant suggestions</p>
          </div>
        ) : loading ? (
          <div className="loading">Loading restaurants...</div>
        ) : restaurants.length === 0 ? (
          <div className="no-results">
            <div className="no-results-icon">🔍</div>
            <h2>No restaurants found</h2>
            <p>Try selecting a different location or check back later</p>
          </div>
        ) : (
          <>
            <div className="section-header">
              <h2 className="section-title">
                Suggested Restaurants in {selectedLocation.name}
              </h2>
              <p className="section-subtitle">
                {restaurants.length} restaurant{restaurants.length !== 1 ? 's' : ''} found
              </p>
            </div>

            <div className="restaurant-grid">
              {restaurants.map(restaurant => (
                <Link
                  key={restaurant._id}
                  to={`/restaurant/${restaurant._id}`}
                  className="restaurant-card"
                >
                  <div className="restaurant-image">
                    <img
                      src={restaurant.image || '/images/default-restaurant.jpg'}
                      alt={restaurant.name}
                      onError={(e) => { e.target.src = '/images/default-restaurant.jpg'; }}
                    />
                    <div className={`rating-badge ${getRatingClass(restaurant.aggregate_rating)}`}>
                      ⭐ {restaurant.aggregate_rating.toFixed(1)}
                    </div>
                  </div>

                  <div className="restaurant-info">
                    <h3 className="restaurant-name">{restaurant.name}</h3>
                    <p className="restaurant-cuisine">{restaurant.cuisines}</p>
                    <div className="restaurant-details">
                      <span className="restaurant-locality">📍 {restaurant.locality}</span>
                      <span className="restaurant-cost">💰 ₹{restaurant.cost_for_two} for two</span>
                    </div>
                    {restaurant.popular_dishes && (
                      <p className="popular-dishes">
                        <strong>Popular:</strong> {restaurant.popular_dishes}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
