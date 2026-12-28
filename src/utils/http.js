import axios from "axios";

const API = import.meta.env.VITE_APP_URL || "";

// Attach the login token to every request that goes to the ProShop API.
axios.interceptors.request.use((config) => {
  const saved = localStorage.getItem("userInfo");
  const token = saved ? JSON.parse(saved).token : null;
  const toApi = API && String(config.url || "").startsWith(API);
  if (token && toApi && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// When the session has expired, sign the user out and send them to the login page.
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = String(error.config?.url || "");
    const isLogin = url.includes("/api/user/login") || url.includes("/api/user/register");
    if (error.response?.status === 401 && !isLogin && localStorage.getItem("userInfo")) {
      localStorage.removeItem("userInfo");
      window.location.assign("/login");
    }
    return Promise.reject(error);
  }
);
