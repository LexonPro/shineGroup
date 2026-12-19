/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect, useContext, useCallback } from 'react';
import API from '../utils/api';

const AuthContext = createContext(null);
const VALID_ADMIN_ROLES = new Set(['admin', 'superadmin']);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const clearLegacyStorage = () => {
    try {
      localStorage.removeItem('adminToken');
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
  };

  const refreshProfile = useCallback(async () => {
    try {
      const response = await API.get('/auth/profile');
      const profile = response.data?.success ? response.data.admin : null;
      if (profile && VALID_ADMIN_ROLES.has(profile.role)) {
        setAdmin(profile);
        return profile;
      }
      setAdmin(null);
      return null;
    } catch {
      // Any auth or verification error clears local authenticated state immediately
      setAdmin(null);
      return null;
    }
  }, []);

  useEffect(() => {
    clearLegacyStorage();
    let isMounted = true;

    API.get('/auth/profile')
      .then((response) => {
        if (!isMounted) return;
        const profile = response.data?.success ? response.data.admin : null;
        if (profile && VALID_ADMIN_ROLES.has(profile.role)) {
          setAdmin(profile);
        } else {
          setAdmin(null);
        }
      })
      .catch(() => {
        if (isMounted) {
          setAdmin(null);
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const login = useCallback((adminData) => {
    clearLegacyStorage();
    if (adminData && VALID_ADMIN_ROLES.has(adminData.role)) {
      setAdmin(adminData);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await API.post('/auth/logout');
    } catch {
      // Even if the network request fails, clear local session state
    } finally {
      clearLegacyStorage();
      setAdmin(null);
    }
  }, []);

  const logoutAll = useCallback(async () => {
    try {
      await API.post('/auth/logout-all');
    } finally {
      clearLegacyStorage();
      setAdmin(null);
    }
  }, []);

  const isAuthenticated = Boolean(admin && VALID_ADMIN_ROLES.has(admin.role));
  const isSuperAdmin = Boolean(admin && admin.role === 'superadmin');

  return (
    <AuthContext.Provider
      value={{
        admin,
        loading,
        isAuthenticated,
        isSuperAdmin,
        login,
        logout,
        logoutAll,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
