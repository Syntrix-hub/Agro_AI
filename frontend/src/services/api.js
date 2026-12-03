import axios from 'axios';

const rawBaseUrl =
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.PROD ? 'https://agrovision-ai-backend-g9gd.onrender.com' : '');
export const BACKEND_ORIGIN = (
  rawBaseUrl || 'http://localhost:8000'
)
  .replace(/\/api\/?$/, '')
  .replace(/\/+$/, '');

export const API_BASE_URL = `${BACKEND_ORIGIN}/api`;

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 65000, // Accommodate Render free-tier cold starts on mobile
  headers: {
    'Content-Type': 'application/json',
  },
});

let wakeStarted = false;
export function wakeBackend() {
  if (wakeStarted) return;
  wakeStarted = true;
  fetch(`${BACKEND_ORIGIN}/`, { method: 'GET', mode: 'cors' }).catch(() => {});
}

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('agrovision_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear stale/invalid JWT tokens on 401 Unauthorized
      localStorage.removeItem('agrovision_token');
      localStorage.removeItem('agrovision_user');
      window.dispatchEvent(new Event('agrovision_auth_logout'));
    }
    return Promise.reject(error);
  }
);

export default api;
