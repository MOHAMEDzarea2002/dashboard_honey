import axios from "axios";
import { auth } from "../firebase/firebase"; // عدل المسار حسب مشروعك

const api = axios.create({
  baseURL: "https://honey-store-backend.vercel.app/api/",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 3000,
});

api.interceptors.request.use(
  async (config) => {
    const user = auth.currentUser;

    if (user) {
      const token = await user.getIdToken();

      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
