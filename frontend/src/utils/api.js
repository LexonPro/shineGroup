import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api', // Can swap for dynamic env variables when deploying to Render/Vercel
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor to inject token on the fly
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default API;
