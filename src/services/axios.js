import axios from "axios";
import Cookies from "js-cookie";

const api = axios.create({
  baseURL: "https://extesys-back-end-production.up.railway.app",
});

// Interceptor para adicionar o token em todas as requisições
api.interceptors.request.use((config) => {
  const token = Cookies.get("token");
  if (token) {
    config.headers.Authorization = `${token}`;
  }
  return config;
});

export default api;

