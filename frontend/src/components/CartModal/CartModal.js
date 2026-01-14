import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import './CartModal.css';

const CartModal = ({ onClose }) => {
  const { orders } = useContext(AppContext);
  const latestOrder = orders[orders.length - 1];

  if (!latestOrder) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal cart-modal" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2 className="modal-title">Cart</h2>
            <button className="modal-close" onClick={onClose}>×</button>
          </div>
          <div className="modal-body">
            <div className="empty-cart">
              <p>No orders placed yet</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal cart-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 className="modal-title">Order Placed Successfully! 🎉</h2>
            <p className="modal-subtitle">Your order has been confirmed</p>
          </div>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="success-banner">
            <div className="success-icon">✓</div>
            <h3>Thank you for your order!</h3>
            <p>Order ID: #{latestOrder._id ? latestOrder._id.slice(-8) : 'N/A'}</p>
          </div>

          <div className="order-details-section">
            <h3 className="section-title">Order Summary</h3>
            
            <div className="order-info-card">
              <div className="info-row">
                <span className="label">Restaurant:</span>
                <span className="value">{latestOrder.restaurant_name}</span>
              </div>
              <div className="info-row">
                <span className="label">Status:</span>
                <span className="value status">{latestOrder.status.toUpperCase()}</span>
              </div>
            </div>

            <div className="ordered-items">
              <h4>Items Ordered</h4>
              {latestOrder.items.map((item, index) => (
                <div key={index} className="cart-item">
                  <div className="cart-item-info">
                    <span className="item-name">{item.name}</span>
                    <span className="item-qty">x{item.quantity}</span>
                  </div>
                  <span className="item-price">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="order-total-section">
              <div className="total-row">
                <span>Subtotal:</span>
                <span>₹{latestOrder.subtotal}</span>
              </div>
              <div className="total-row">
                <span>Tax:</span>
                <span>₹{latestOrder.tax}</span>
              </div>
              <div className="total-row">
                <span>Delivery Fee:</span>
                <span>₹{latestOrder.delivery_fee}</span>
              </div>
              <div className="total-row grand-total">
                <span>Total Paid:</span>
                <span>₹{latestOrder.total}</span>
              </div>
            </div>

            <div className="delivery-info">
              <h4>Delivery Address</h4>
              <p>{latestOrder.shipping_address.street}</p>
              <p>
                {latestOrder.shipping_address.city}, {latestOrder.shipping_address.state} {latestOrder.shipping_address.zip}
              </p>
            </div>

            <div className="payment-info">
              <h4>Payment Method</h4>
              <p>
                {latestOrder.payment.method === 'credit_card' ? 'Credit Card' : 'Debit Card'} 
                {latestOrder.payment.card_last_four && ` ending in ${latestOrder.payment.card_last_four}`}
              </p>
              <span className="payment-status">✓ Payment Successful</span>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-primary full-width" onClick={onClose}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartModal;
