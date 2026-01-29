import apiClient from "./client";

/* ================= PRODUCTS ================= */

export const getAllProducts = () => {
  return apiClient.get("/products");
};

export const createProductFilter = (data) => {
  return apiClient.post("/products/productListFilter", data);
};

/* ================= CART ================= */

// ✅ correct: send items as-is
export const addItemToCart = (items) => {
  return apiClient.post("/carts/addItemToCart", items);
};

export const getCart = () => {
  return apiClient.get("/carts/cart");
};

export const clearCart = () => {
  return apiClient.delete("/carts/clearCart");
};

export const removeCartItem = (cartItemId) => {
  return apiClient.delete(`/carts/removeCartItem/${cartItemId}`);
};

export const updateCartItemQty = (cartItemId, qty) => {
  return apiClient.put(`/carts/updateCartItem/${cartItemId}`, { qty });
};

/* ================= ORDERS ================= */

// ✅ correct
export const createOrder = (data) => {
  return apiClient.post("/orders/createOrder", data);
};

// ✅ correct for /orders/getOrdersByUser
export const getOrdersByUser = () => {
  return apiClient.get("/orders/getOrdersByUser");
};