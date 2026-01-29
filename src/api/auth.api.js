import apiClient from "./client";

/* CREATE ACCOUNT */
export const registerApi = (payload) => {
  return apiClient.post("/auth/registerCustomer", payload);
};

/* LOGIN */
export const loginApi = (payload) => {
  return apiClient.post("/auth/login", payload);
};
