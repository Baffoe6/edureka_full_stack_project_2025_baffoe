import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import './OrderSummary.css';

const OrderSummary = ({ restaurantId, restaurantName, onClose, onProceed }) => {
  const { cart, updateQuantity, getCartTotal } = useContext(AppContext);

  const restaurantItems = cart.filter(item => item.restaurant_id === restaurantId);
  const subtotal = restaurantItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const tax = Math.round(subtotal * 0.05); // 5% tax
  const deliveryFee = 50;
  const grandTotal = subtotal + tax + deliveryFee;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal order-summary-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 className="modal-title">Order Summary</h2>
            <p className="modal-subtitle">{restaurantName}</p>
          </div>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          {restaurantItems.length === 0 ? (
            <div className="empty-cart">
              <p>No items in cart</p>
            </div>
          ) : (
            <>
              <div className="order-items">
                {restaurantItems.map(item => (
                  <div key={item.menu_item_id} className="order-item">
                    <div className="item-details">
                      <h4 className="item-name">{item.name}</h4>
                      <p className="item-price">₹{item.price} each</p>
                    </div>

                    <div className="item-controls">
                      <div className="quantity-control">
                        <button
                          className="qty-btn"
                          onClick={() => updateQuantity(item.menu_item_id, item.quantity - 1)}
                        >
                          −
                        </button>
                        <span className="qty-display">{item.quantity}</span>
                        <button
                          className="qty-btn"
                          onClick={() => updateQuantity(item.menu_item_id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <p className="item-total">₹{item.price * item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-calculation">
                <div className="calc-row">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="calc-row">
                  <span>Tax (5%)</span>
                  <span>₹{tax}</span>
                </div>
                <div className="calc-row">
                  <span>Delivery Fee</span>
                  <span>₹{deliveryFee}</span>
                </div>
                <div className="calc-row total">
                  <span>Grand Total</span>
                  <span>₹{grandTotal}</span>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>
            Back to Menu
          </button>
          <button
            className="btn-primary"
            onClick={onProceed}
            disabled={restaurantItems.length === 0}
          >
            Proceed to Billing
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
