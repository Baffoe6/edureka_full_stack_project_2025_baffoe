import React, { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import axios from 'axios';
import './Header.css';

const Header = () => {
  const { selectedLocation, setSelectedLocation, getCartCount } = useContext(AppContext);
  const [locations, setLocations] = useState([]);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      const response = await axios.get('/api/locations');
      setLocations(response.data);
    } catch (error) {
      console.error('Error fetching locations:', error);
    }
  };

  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
    setShowLocationDropdown(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>Zomato</h1>
        </Link>

        <div className="header-controls">
          <div className="location-selector">
            <button
              className="location-btn"
              onClick={() => setShowLocationDropdown(!showLocationDropdown)}
            >
              <span className="location-icon">📍</span>
              <span className="location-text">
                {selectedLocation ? selectedLocation.name : 'Select Location'}
              </span>
              <span className="dropdown-icon">▼</span>
            </button>

            {showLocationDropdown && (
              <div className="location-dropdown">
                <div className="dropdown-header">Select Your Location</div>
                {locations.map(location => (
                  <div
                    key={location.location_id}
                    className={`location-item ${selectedLocation?.location_id === location.location_id ? 'active' : ''}`}
                    onClick={() => handleLocationSelect(location)}
                  >
                    <div className="location-name">{location.name}</div>
                    <div className="location-city">{location.city}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link to="/filter" className="filter-link">
            <button className="header-btn">
              <span>🔍</span>
              <span>Search & Filter</span>
            </button>
          </Link>

          <div className="cart-icon">
            <span>🛒</span>
            {getCartCount() > 0 && (
              <span className="cart-badge">{getCartCount()}</span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
