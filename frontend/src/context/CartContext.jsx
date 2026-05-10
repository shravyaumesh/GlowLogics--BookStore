import { createContext, useState } from 'react';

// 1. Create the Context (the global brain)
export const CartContext = createContext();

// 2. Create the Provider (the component that wraps our app and holds the data)
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Function to add a product to the cart
  const addToCart = (product) => {
    setCart((prevCart) => {
      // Check if item is already in cart to avoid duplicates (we can add quantity logic later!)
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) return prevCart; 
      
      return [...prevCart, product];
    });
    alert(`${product.name} added to cart!`); // A simple popup for now
  };

  // Function to remove an item
  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter(item => item.id !== productId));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};