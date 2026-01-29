import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { getCart } from "../api/product.api";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(false);

  /* 🔄 Always sync from backend */
  const fetchCartCount = async () => {
    try {
      setLoading(true);

      const res = await getCart();

      // Adjust if API structure differs
      const items = res.data?.items || [];
      setCartCount(items.length);
    } catch (error) {
      console.log("❌ Cart sync failed:", error);
      setCartCount(0);
    } finally {
      setLoading(false);
    }
  };

  /* ➕ After ADD item */
  const onItemAdded = async () => {
    await fetchCartCount();
  };

  /* ➖ After REMOVE item */
  const onItemRemoved = async () => {
    await fetchCartCount();
  };

  /* 🧹 After CLEAR cart */
  const onCartCleared = async () => {
    setCartCount(0);
  };

  /* 🟢 Load once on app start */
  useEffect(() => {
    fetchCartCount();
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartCount,
        loading,
        fetchCartCount,
        onItemAdded,
        onItemRemoved,
        onCartCleared,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
