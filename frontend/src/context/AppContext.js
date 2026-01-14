import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState({ name: '', email: '' });

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item, restaurantId, restaurantName) => {
    const existingItem = cart.find(
      cartItem => cartItem.menu_item_id === item._id && cartItem.restaurant_id === restaurantId
    );

    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.menu_item_id === item._id && cartItem.restaurant_id === restaurantId
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, {
        menu_item_id: item._id,
        name: item.name,
        price: item.price,
        quantity: 1,
        restaurant_id: restaurantId,
        restaurant_name: restaurantName
      }]);
    }
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.menu_item_id !== itemId));
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
    } else {
      setCart(cart.map(item =>
        item.menu_item_id === itemId
          ? { ...item, quantity }
          : item
      ));
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const addOrder = (order) => {
    setOrders([...orders, order]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <AppContext.Provider value={{
      selectedLocation,
      setSelectedLocation,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      getCartCount,
      orders,
      addOrder,
      user,
      setUser
    }}>
      {children}
    </AppContext.Provider>
  );
};
