import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem("solestyle_cart")) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem("solestyle_cart", JSON.stringify(items));
  }, [items]);

  const addItem = (product, size, quantity = 1) => {
    setItems(current => {
      const found = current.find(i => i.product._id === product._id && i.size === size);
      if (found) return current.map(i => i === found ? { ...i, quantity: i.quantity + quantity } : i);
      return [...current, { product, size, quantity }];
    });
  };

  const removeItem = (id, size) => setItems(current => current.filter(i => !(i.product._id === id && i.size === size)));
  const clearCart = () => setItems([]);
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return <CartContext.Provider value={{ items, addItem, removeItem, clearCart, total }}>{children}</CartContext.Provider>;
}
