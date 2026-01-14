import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import axios from 'axios';
import './Filter.css';

const Filter = () => {
  const { selectedLocation } = useContext(AppContext);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Filter states
  const [selectedCuisines, setSelectedCuisines] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [costRange, setCostRange] = useState([0, 5000]);
  const [sortBy, setSortBy] = useState('rating');
  
  const [allCuisines, setAllCuisines] = useState([]);

  useEffect(() => {
    fetchCuisines();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [selectedLocation, selectedCuisines, minRating, costRange, sortBy]);

  const fetchCuisines = async () => {
    try {
      const response = await axios.get('/api/restaurants');
      const cuisineSet = new Set();
      response.data.forEach(restaurant => {
        restaurant.cuisine.forEach(c => cuisineSet.add(c));
      });
      setAllCuisines(Array.from(cuisineSet).sort());
    } catch (error) {
      console.error('Error fetching cuisines:', error);
    }
  };

  const applyFilters = async () => {
    setLoading(true);
    try {
      const filterData = {
        location_id: selectedLocation?.location_id,
        cuisine: selectedCuisines.length > 0 ? selectedCuisines : undefined,
        min_rating: minRating > 0 ? minRating : undefined,
        min_cost: costRange[0],
        max_cost: costRange[1],
        sort: sortBy
      };

      const response = await axios.post('/api/restaurants/filter', filterData);
      setRestaurants(response.data);
    } catch (error) {
      console.error('Error filtering restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCuisineToggle = (cuisine) => {
    if (selectedCuisines.includes(cuisine)) {
      setSelectedCuisines(selectedCuisines.filter(c => c !== cuisine));
    } else {
      setSelectedCuisines([...selectedCuisines, cuisine]);
    }
  };

  const clearFilters = () => {
    setSelectedCuisines([]);
    setMinRating(0);
    setCostRange([0, 5000]);
    setSortBy('rating');
  };

  const getRatingClass = (rating) => {
    if (rating >= 4.5) return 'excellent';
    if (rating >= 4.0) return 'very-good';
    if (rating >= 3.5) return 'good';
    if (rating >= 3.0) return 'average';
    return 'poor';
  };

  return (
    <div className="filter-page">
      <div className="container">
        <div className="filter-header">
          <h1 className="page-title">Search & Filter Restaurants</h1>
          {selectedLocation && (
            <p className="page-subtitle">Showing results for {selectedLocation.name}</p>
          )}
        </div>

        <div className="filter-layout">
          <aside className="filter-sidebar">
            <div className="filter-header-actions">
              <h2>Filters</h2>
              <button className="clear-btn" onClick={clearFilters}>Clear All</button>
            </div>

            {/* Cuisine Filter */}
            <div className="filter-section">
              <h3 className="filter-title">Cuisine</h3>
              <div className="filter-options">
                {allCuisines.map(cuisine => (
                  <label key={cuisine} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={selectedCuisines.includes(cuisine)}
                      onChange={() => handleCuisineToggle(cuisine)}
                    />
                    <span>{cuisine}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Rating Filter */}
            <div className="filter-section">
              <h3 className="filter-title">Minimum Rating</h3>
              <div className="rating-options">
                {[0, 3, 3.5, 4, 4.5].map(rating => (
                  <label key={rating} className="radio-label">
                    <input
                      type="radio"
                      name="rating"
                      checked={minRating === rating}
                      onChange={() => setMinRating(rating)}
                    />
                    <span>
                      {rating === 0 ? 'Any' : `${rating}+ ⭐`}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Cost Filter */}
            <div className="filter-section">
              <h3 className="filter-title">Cost for Two</h3>
              <div className="cost-range">
                <div className="range-labels">
                  <span>₹{costRange[0]}</span>
                  <span>₹{costRange[1]}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5000"
                  step="100"
                  value={costRange[0]}
                  onChange={(e) => setCostRange([parseInt(e.target.value), costRange[1]])}
                  className="range-slider"
                />
                <input
                  type="range"
                  min="0"
                  max="5000"
                  step="100"
                  value={costRange[1]}
                  onChange={(e) => setCostRange([costRange[0], parseInt(e.target.value)])}
                  className="range-slider"
                />
              </div>
            </div>

            {/* Sort Filter */}
            <div className="filter-section">
              <h3 className="filter-title">Sort By</h3>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="rating">Rating (High to Low)</option>
                <option value="cost_low">Cost (Low to High)</option>
                <option value="cost_high">Cost (High to Low)</option>
              </select>
            </div>
          </aside>

          <main className="filter-results">
            {!selectedLocation ? (
              <div className="no-location-message">
                <div className="message-icon">📍</div>
                <h2>Please select a location</h2>
                <p>Choose a location from the header to filter restaurants</p>
              </div>
            ) : loading ? (
              <div className="loading">Filtering restaurants...</div>
            ) : restaurants.length === 0 ? (
              <div className="no-results-found">
                <div className="no-results-icon">😕</div>
                <h2>No restaurants found</h2>
                <p>Try adjusting your filters or selecting a different location</p>
                <button className="btn-primary" onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                <div className="results-header">
                  <h2>{restaurants.length} restaurant{restaurants.length !== 1 ? 's' : ''} found</h2>
                </div>

                <div className="restaurant-list">
                  {restaurants.map(restaurant => (
                    <Link
                      key={restaurant._id}
                      to={`/restaurant/${restaurant._id}`}
                      className="restaurant-list-item"
                    >
                      <div className="restaurant-image-small">
                        <img
                          src={restaurant.image || '/images/default-restaurant.jpg'}
                          alt={restaurant.name}
                          onError={(e) => { e.target.src = '/images/default-restaurant.jpg'; }}
                        />
                      </div>

                      <div className="restaurant-details-section">
                        <div className="restaurant-header">
                          <h3 className="restaurant-name">{restaurant.name}</h3>
                          <div className={`rating-badge ${getRatingClass(restaurant.aggregate_rating)}`}>
                            ⭐ {restaurant.aggregate_rating.toFixed(1)}
                          </div>
                        </div>

                        <p className="restaurant-cuisine">{restaurant.cuisines}</p>

                        <div className="restaurant-meta">
                          <span className="meta-item">📍 {restaurant.locality}</span>
                          <span className="meta-item">💰 ₹{restaurant.cost_for_two} for two</span>
                          {restaurant.votes > 0 && (
                            <span className="meta-item">👥 {restaurant.votes} votes</span>
                          )}
                        </div>

                        {restaurant.popular_dishes && (
                          <p className="popular-dishes-text">
                            <strong>Popular:</strong> {restaurant.popular_dishes}
                          </p>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Filter;
