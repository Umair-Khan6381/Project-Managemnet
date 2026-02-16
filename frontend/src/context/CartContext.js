import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : { items: [], subtotal: 0, itemCount: 0 };
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = useCallback((product, quantity = 1) => {
    setCart(prevCart => {
      const existingItemIndex = prevCart.items.findIndex(
        item => item.product._id === product._id
      );

      let newItems;
      if (existingItemIndex > -1) {
        newItems = prevCart.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        newItems = [...prevCart.items, { product, quantity, price: product.price }];
      }

      const subtotal = newItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

      return { items: newItems, subtotal, itemCount };
    });

    return { success: true };
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity < 1) {
      return removeFromCart(productId);
    }

    setCart(prevCart => {
      const newItems = prevCart.items.map(item =>
        item.product._id === productId
          ? { ...item, quantity }
          : item
      );

      const subtotal = newItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

      return { items: newItems, subtotal, itemCount };
    });

    return { success: true };
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart(prevCart => {
      const newItems = prevCart.items.filter(
        item => item.product._id !== productId
      );

      const subtotal = newItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

      return { items: newItems, subtotal, itemCount };
    });

    return { success: true };
  }, []);

  const clearCart = useCallback(() => {
    setCart({ items: [], subtotal: 0, itemCount: 0 });
    return { success: true };
  }, []);

  const getItemCount = useCallback(() => {
    return cart?.itemCount || 0;
  }, [cart]);

  const getSubtotal = useCallback(() => {
    return cart?.subtotal || 0;
  }, [cart]);

  const value = {
    cart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getItemCount,
    getSubtotal
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export default CartContext;
