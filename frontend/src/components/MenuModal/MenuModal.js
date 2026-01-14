import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import './MenuModal.css';

const MenuModal = ({ menu, restaurant, onClose, onPlaceOrder }) => {
  const { addToCart, cart } = useContext(AppContext);

  const getItemQuantity = (itemId) => {
    const cartItem = cart.find(
      item => item.menu_item_id === itemId && item.restaurant_id === restaurant._id
    );
    return cartItem ? cartItem.quantity : 0;
  };

  const handleAddToCart = (item) => {
    addToCart(item, restaurant._id, restaurant.name);
  };

  // Group items by category
  const itemsByCategory = menu.items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal menu-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 className="modal-title">{restaurant.name}</h2>
            <p className="modal-subtitle">Select items to order</p>
          </div>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          {Object.entries(itemsByCategory).map(([category, items]) => (
            <div key={category} className="menu-category">
              <h3 className="category-title">{category}</h3>
              <div className="menu-items">
                {items.map(item => (
                  <div key={item._id} className="menu-item">
                    <div className="menu-item-info">
                      <div className="menu-item-header">
                        <span className="veg-indicator">{item.is_veg ? '🟢' : '🔴'}</span>
                        <h4 className="menu-item-name">{item.name}</h4>
                      </div>
                      {item.description && (
                        <p className="menu-item-description">{item.description}</p>
                      )}
                      <p className="menu-item-price">₹{item.price}</p>
                    </div>

                    <div className="menu-item-actions">
                      {getItemQuantity(item._id) > 0 ? (
                        <div className="quantity-badge">
                          Added ({getItemQuantity(item._id)})
                        </div>
                      ) : null}
                      <button
                        className="btn-add"
                        onClick={() => handleAddToCart(item)}
                        disabled={!item.is_available}
                      >
                        {item.is_available ? 'Add +' : 'Unavailable'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>
            Continue Shopping
          </button>
          <button
            className="btn-primary"
            onClick={onPlaceOrder}
            disabled={cart.filter(item => item.restaurant_id === restaurant._id).length === 0}
          >
            View Order Summary
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuModal;
