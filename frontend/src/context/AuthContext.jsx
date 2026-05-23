import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('adminToken') || null);

  // Setup default axios authorization header if token exists
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      localStorage.setItem('adminToken', token);
      
      // Optionally verify profile with backend
      axios.get('http://localhost:5000/api/auth/profile')
        .then(response => {
          if (response.data.success) {
            setAdmin(response.data.admin);
          } else {
            logout();
          }
        })
        .catch(err => {
          console.error('[AUTH CONTEXT] Token verification failed:', err.message);
          // If server is down, keep the token but clear loading
        })
        .finally(() => setLoading(false));
    } else {
      delete axios.defaults.headers.common['Authorization'];
      localStorage.removeItem('adminToken');
      setAdmin(null);
      setLoading(false);
    }
  }, [token]);

  const login = (jwtToken, adminData) => {
    setToken(jwtToken);
    setAdmin(adminData);
  };

  const logout = () => {
    setToken(null);
    setAdmin(null);
    localStorage.removeItem('adminToken');
    delete axios.defaults.headers.common['Authorization'];
  };

  return (
    <AuthContext.Provider value={{ admin, token, loading, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;
