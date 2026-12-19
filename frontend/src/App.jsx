import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ProtectedRoute from './components/ProtectedRoute';
import BackendStatus from './components/BackendStatus';
import { ADMIN_LOGIN_PATH, ADMIN_DASHBOARD_PATH } from './utils/routes';

// Import Pages
import Home from './pages/Home';
import Education from './pages/Education';
import Ventures from './pages/Ventures';
import Security from './pages/Security';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';
import { PrivacyPolicy, TermsConditions } from './pages/Legal';

const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollManager />
        <div className="relative min-h-screen flex flex-col overflow-x-hidden">
          <Navbar />

          <main className="flex-grow">
            <Routes>
              {/* Public Routes (open without authentication) */}
              <Route path="/" element={<Home />} />
              <Route path="/education" element={<Education />} />
              <Route path="/ventures" element={<Ventures />} />
              <Route path="/security" element={<Security />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsConditions />} />

              {/* Hidden Admin Authentication & Console Routes */}
              <Route path={ADMIN_LOGIN_PATH} element={<Login />} />
              <Route
                path={ADMIN_DASHBOARD_PATH}
                element={
                  <ProtectedRoute allowedRoles={['admin', 'superadmin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Catch-all 404 (prevents leaking route hints) */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <WhatsAppButton />
          <BackendStatus />
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
