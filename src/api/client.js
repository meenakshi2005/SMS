import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

// const apiClient = axios.create({
//   baseURL: "http://3.7.149.91:3000/api", 
//   headers: {
//     "Content-Type": "application/json",
//   },
//   timeout: 10000,
// });

const apiClient = axios.create({
  baseURL: "https://easyshop.consultit.co.in/api", 
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

/* ================= REQUEST INTERCEPTOR ================= */
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem("token");

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.log("Token fetch error:", error);
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* ================= RESPONSE INTERCEPTOR ================= */
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.log(error,"Er")
    // Optional: handle 401 globally
    if (error?.response?.status === 401) {
      console.log("Unauthorized - token expired");
      // logout logic here if needed
    }
    return Promise.reject(error);
  }
);

export default apiClient;
