import axios from "axios";

// REACT_APP_API_URL is set in .env
// Phase 2 (servers):  /api          → NGINX routes to backend server
// Phase 3 (docker):   /api          → NGINX container routes to backend container
// Phase 4 (k8s):      /api          → Ingress routes to backend service
const instance = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  headers: { "Content-Type": "application/json" }
});

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default instance;
