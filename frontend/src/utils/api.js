import axios from 'axios';

const resolveApiBaseUrl = () => {
  let rawBaseURL = (import.meta.env.VITE_API_URL || '').trim();

  if (!rawBaseURL) {
    rawBaseURL = import.meta.env.PROD ? '/api' : 'http://localhost:5000/api';
  }

  // Prepend https:// if a bare hostname is provided by Render blueprints
  if (!rawBaseURL.startsWith('http://') && !rawBaseURL.startsWith('https://') && !rawBaseURL.startsWith('/')) {
    rawBaseURL = `https://${rawBaseURL}`;
  }

  // Upgrade insecure HTTP origins in production builds (except localhost)
  if (import.meta.env.PROD && rawBaseURL.startsWith('http://') && !rawBaseURL.includes('localhost') && !rawBaseURL.includes('127.0.0.1')) {
    rawBaseURL = rawBaseURL.replace(/^http:\/\//, 'https://');
  }

  // Guarantee /api suffix
  if (!rawBaseURL.endsWith('/api') && !rawBaseURL.endsWith('/api/')) {
    rawBaseURL = rawBaseURL.endsWith('/') ? `${rawBaseURL}api` : `${rawBaseURL}/api`;
  }

  return rawBaseURL.replace(/\/+$/, '');
};

const API = axios.create({
  baseURL: resolveApiBaseUrl(),
  withCredentials: true,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'ShineClient',
  },
});

export default API;
