import axios from 'axios';

// Dynamically sanitize the API base URL to ensure compatibility with Render blueprint bindings
let rawBaseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Prepend https:// protocol if we have a raw domain name (e.g. shine-group-api.onrender.com)
if (rawBaseURL && !rawBaseURL.startsWith('http://') && !rawBaseURL.startsWith('https://') && !rawBaseURL.startsWith('/')) {
  rawBaseURL = `https://${rawBaseURL}`;
}

// Guarantee that /api is appended to the root endpoint (e.g. https://domain.com -> https://domain.com/api)
if (rawBaseURL && !rawBaseURL.endsWith('/api') && !rawBaseURL.endsWith('/api/')) {
  rawBaseURL = rawBaseURL.endsWith('/') ? `${rawBaseURL}api` : `${rawBaseURL}/api`;
}

const API = axios.create({
  baseURL: rawBaseURL,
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
