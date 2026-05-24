/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect, useContext } from 'react';
import API from '../utils/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('adminToken') || null);
  // Lazy initialize loading state based on presence of a token to avoid synchronous state transitions in effects
  const [loading, setLoading] = useState(!!localStorage.getItem('adminToken'));

  const logout = () => {
    localStorage.removeItem('adminToken');
    setToken(null);
    setAdmin(null);
    setLoading(false);
  };

  // Verify security profile with backend on startup if token is present
  useEffect(() => {
    if (!token) return;

    let isMounted = true;
    
    API.get('/auth/profile')
      .then(response => {
        if (isMounted) {
          if (response.data.success) {
            setAdmin(response.data.admin);
          } else {
            logout();
          }
        }
      })
      .catch(err => {
        console.error('[AUTH CONTEXT] Token verification failed:', err.message);
        // Do not wipe local auth token if connection failed (e.g. backend warming up/offline)
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [token]);

  const login = (jwtToken, adminData) => {
    localStorage.setItem('adminToken', jwtToken);
    setToken(jwtToken);
    setAdmin(adminData);
  };

  return (
    <AuthContext.Provider value={{ admin, token, loading, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;
