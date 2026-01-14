import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import axios from 'axios';
import MenuModal from '../../components/MenuModal/MenuModal';
import ImageGallery from '../../components/ImageGallery/ImageGallery';
import OrderSummary from '../../components/OrderSummary/OrderSummary';
import BillingModal from '../../components/BillingModal/BillingModal';
import PaymentModal from '../../components/PaymentModal/PaymentModal';
import CartModal from '../../components/CartModal/CartModal';
import './Details.css';

const Details = () => {
  const { id } = useParams();
  const { cart } = useContext(AppContext);
  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  
  // Modal states
  const [showMenuModal, setShowMenuModal] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [showOrderSummary, setShowOrderSummary] = useState(false);
  const [showBilling, setShowBilling] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [showCart, setShowCart] = useState(false);
  
  const [billingData, setBillingData] = useState(null);

  useEffect(() => {
    fetchRestaurantDetails();
    fetchMenu();
  }, [id]);

  const fetchRestaurantDetails = async () => {
    try {
      const response = await axios.get(`/api/restaurants/${id}`);
      setRestaurant(response.data);
    } catch (error) {
      console.error('Error fetching restaurant:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMenu = async () => {
    try {
      const response = await axios.get(`/api/menu/${id}`);
      setMenu(response.data);
    } catch (error) {
      console.error('Error fetching menu:', error);
    }
  };

  const handlePlaceOrder = () => {
    const restaurantItems = cart.filter(item => item.restaurant_id === id);
    if (restaurantItems.length === 0) {
      alert('Please add items to cart first');
      return;
    }
    setShowMenuModal(false);
    setShowOrderSummary(true);
  };

  const handleProceedToBilling = () => {
    setShowOrderSummary(false);
    setShowBilling(true);
  };

  const handleProceedToPayment = (data) => {
    setBillingData(data);
    setShowBilling(false);
    setShowPayment(true);
  };

  const handlePaymentComplete = (order) => {
    setShowPayment(false);
    setShowCart(true);
  };

  const getRatingClass = (rating) => {
    if (rating >= 4.5) return 'excellent';
    if (rating >= 4.0) return 'very-good';
    if (rating >= 3.5) return 'good';
    if (rating >= 3.0) return 'average';
    return 'poor';
  };

  if (loading) {
    return <div className="loading">Loading restaurant details...</div>;
  }

  if (!restaurant) {
    return <div className="error">Restaurant not found</div>;
  }

  return (
    <div className="details-page">
      <div className="restaurant-hero">
        <div className="hero-image">
          <img
            src={restaurant.image || '/images/default-restaurant.jpg'}
            alt={restaurant.name}
            onError={(e) => { e.target.src = '/images/default-restaurant.jpg'; }}
          />
          <button className="gallery-btn" onClick={() => setShowGallery(true)}>
            📷 View Gallery
          </button>
        </div>

        <div className="hero-overlay">
          <div className="container">
            <div className="hero-content">
              <h1 className="restaurant-title">{restaurant.name}</h1>
              <p className="restaurant-cuisine-large">{restaurant.cuisines}</p>
              <p className="restaurant-address">📍 {restaurant.address}</p>

              <div className="restaurant-stats">
                <div className={`stat-box rating ${getRatingClass(restaurant.aggregate_rating)}`}>
                  <div className="stat-value">⭐ {restaurant.aggregate_rating.toFixed(1)}</div>
                  <div className="stat-label">{restaurant.rating_text}</div>
                  <div className="stat-sublabel">{restaurant.votes} votes</div>
                </div>

                <div className="stat-box">
                  <div className="stat-value">₹{restaurant.cost_for_two}</div>
                  <div className="stat-label">Cost for two</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="details-content">
          <div className="tabs">
            <button
              className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button
              className={`tab ${activeTab === 'contact' ? 'active' : ''}`}
              onClick={() => setActiveTab('contact')}
            >
              Contact
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'overview' && (
              <div className="overview-section">
                <h2 className="section-title">About this place</h2>

                <div className="info-grid">
                  <div className="info-card">
                    <h3>Cuisine</h3>
                    <p>{restaurant.cuisines}</p>
                  </div>

                  <div className="info-card">
                    <h3>Average Cost</h3>
                    <p>₹{restaurant.cost_for_two} for two people</p>
                  </div>

                  {restaurant.popular_dishes && (
                    <div className="info-card full-width">
                      <h3>Popular Dishes</h3>
                      <p>{restaurant.popular_dishes}</p>
                    </div>
                  )}

                  {restaurant.mealtype && restaurant.mealtype.length > 0 && (
                    <div className="info-card">
                      <h3>Meal Types</h3>
                      <p>{restaurant.mealtype.join(', ')}</p>
                    </div>
                  )}
                </div>

                <div className="order-section">
                  <button
                    className="btn-primary btn-large"
                    onClick={() => setShowMenuModal(true)}
                  >
                    🍽️ Place Online Order
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="contact-section">
                <h2 className="section-title">Contact Information</h2>

                <div className="contact-grid">
                  <div className="contact-card">
                    <div className="contact-icon">📍</div>
                    <div className="contact-info">
                      <h3>Address</h3>
                      <p>{restaurant.address}</p>
                      <p className="contact-detail">{restaurant.locality}, {restaurant.city}</p>
                    </div>
                  </div>

                  {restaurant.phone && (
                    <div className="contact-card">
                      <div className="contact-icon">📞</div>
                      <div className="contact-info">
                        <h3>Phone Number</h3>
                        <p>{restaurant.phone}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      {showMenuModal && menu && (
        <MenuModal
          menu={menu}
          restaurant={restaurant}
          onClose={() => setShowMenuModal(false)}
          onPlaceOrder={handlePlaceOrder}
        />
      )}

      {showGallery && (
        <ImageGallery
          images={restaurant.thumb || []}
          restaurantName={restaurant.name}
          onClose={() => setShowGallery(false)}
        />
      )}

      {showOrderSummary && (
        <OrderSummary
          restaurantId={id}
          restaurantName={restaurant.name}
          onClose={() => setShowOrderSummary(false)}
          onProceed={handleProceedToBilling}
        />
      )}

      {showBilling && (
        <BillingModal
          onClose={() => setShowBilling(false)}
          onProceed={handleProceedToPayment}
        />
      )}

      {showPayment && billingData && (
        <PaymentModal
          billingData={billingData}
          restaurantId={id}
          restaurantName={restaurant.name}
          onClose={() => setShowPayment(false)}
          onComplete={handlePaymentComplete}
        />
      )}

      {showCart && (
        <CartModal onClose={() => setShowCart(false)} />
      )}
    </div>
  );
};

export default Details;
