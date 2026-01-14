import React, { useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import axios from 'axios';
import './PaymentModal.css';

const PaymentModal = ({ billingData, restaurantId, restaurantName, onClose, onComplete }) => {
  const { cart, clearCart, addOrder } = useContext(AppContext);
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    cardType: 'credit_card'
  });
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const restaurantItems = cart.filter(item => item.restaurant_id === restaurantId);
  const subtotal = restaurantItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const tax = Math.round(subtotal * 0.05);
  const deliveryFee = 50;
  const grandTotal = subtotal + tax + deliveryFee;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPaymentData({ ...paymentData, [name]: value });
    setError('');
  };

  const validateCard = () => {
    if (paymentData.cardNumber.replace(/\s/g, '').length !== 16) {
      setError('Card number must be 16 digits');
      return false;
    }
    if (!paymentData.cardName.trim()) {
      setError('Cardholder name is required');
      return false;
    }
    if (!paymentData.expiryMonth || !paymentData.expiryYear) {
      setError('Expiry date is required');
      return false;
    }
    if (paymentData.cvv.length !== 3) {
      setError('CVV must be 3 digits');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateCard()) return;

    setProcessing(true);
    setError('');

    try {
      const orderData = {
        ...billingData,
        restaurant_id: restaurantId,
        restaurant_name: restaurantName,
        items: restaurantItems,
        payment: {
          method: paymentData.cardType,
          card_last_four: paymentData.cardNumber.slice(-4),
          status: 'completed'
        },
        subtotal,
        tax,
        delivery_fee: deliveryFee,
        total: grandTotal,
        status: 'placed'
      };

      const response = await axios.post('/api/orders', orderData);
      addOrder(response.data);
      clearCart();
      onComplete(response.data);
    } catch (error) {
      console.error('Error placing order:', error);
      setError('Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const formatCardNumber = (value) => {
    const cleaned = value.replace(/\s/g, '');
    const chunks = cleaned.match(/.{1,4}/g) || [];
    return chunks.join(' ').substr(0, 19);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal payment-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 className="modal-title">Payment</h2>
            <p className="modal-subtitle">Complete your payment securely</p>
          </div>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="payment-summary">
              <h3>Order Total: ₹{grandTotal}</h3>
            </div>

            {error && <div className="error">{error}</div>}

            <div className="form-section">
              <div className="card-type-selector">
                <label className="radio-card">
                  <input
                    type="radio"
                    name="cardType"
                    value="credit_card"
                    checked={paymentData.cardType === 'credit_card'}
                    onChange={handleChange}
                  />
                  <span>💳 Credit Card</span>
                </label>
                <label className="radio-card">
                  <input
                    type="radio"
                    name="cardType"
                    value="debit_card"
                    checked={paymentData.cardType === 'debit_card'}
                    onChange={handleChange}
                  />
                  <span>💳 Debit Card</span>
                </label>
              </div>

              <div className="form-group">
                <label>Card Number *</label>
                <input
                  type="text"
                  name="cardNumber"
                  value={paymentData.cardNumber}
                  onChange={(e) => {
                    const formatted = formatCardNumber(e.target.value);
                    setPaymentData({ ...paymentData, cardNumber: formatted });
                  }}
                  placeholder="1234 5678 9012 3456"
                  required
                  maxLength="19"
                />
              </div>

              <div className="form-group">
                <label>Cardholder Name *</label>
                <input
                  type="text"
                  name="cardName"
                  value={paymentData.cardName}
                  onChange={handleChange}
                  placeholder="Name on card"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Month *</label>
                  <select
                    name="expiryMonth"
                    value={paymentData.expiryMonth}
                    onChange={handleChange}
                    required
                  >
                    <option value="">MM</option>
                    {Array.from({ length: 12 }, (_, i) => i + 1).map(month => (
                      <option key={month} value={month.toString().padStart(2, '0')}>
                        {month.toString().padStart(2, '0')}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Expiry Year *</label>
                  <select
                    name="expiryYear"
                    value={paymentData.expiryYear}
                    onChange={handleChange}
                    required
                  >
                    <option value="">YYYY</option>
                    {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() + i).map(year => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>CVV *</label>
                  <input
                    type="password"
                    name="cvv"
                    value={paymentData.cvv}
                    onChange={handleChange}
                    placeholder="123"
                    required
                    maxLength="3"
                  />
                </div>
              </div>
            </div>

            <div className="security-note">
              <p>🔒 Your payment information is secure and encrypted</p>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose} disabled={processing}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={processing}>
              {processing ? 'Processing...' : `Pay ₹${grandTotal}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentModal;
