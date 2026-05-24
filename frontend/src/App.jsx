import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ParticleBg from './components/ParticleBg';
import WhatsAppButton from './components/WhatsAppButton';
import ProtectedRoute from './components/ProtectedRoute';
import BackendStatus from './components/BackendStatus';

// Import Pages
import Home from './pages/Home';
import Education from './pages/Education';
import Ventures from './pages/Ventures';
import Security from './pages/Security';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="relative min-h-screen flex flex-col overflow-hidden">
          
          {/* Animated Matrix Particle Canvas Background */}
          <ParticleBg />
          
          {/* Fixed Glowing Glass Navbar */}
          <Navbar />
          
          {/* Main Content Area with padding for the fixed Navbar */}
          <main className="flex-grow pt-24">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/education" element={<Education />} />
              <Route path="/ventures" element={<Ventures />} />
              <Route path="/security" element={<Security />} />
              <Route path="/login" element={<Login />} />
              
              {/* Secure Admin Console Protected Route */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>

          {/* Floating WhatsApp Interactive Button */}
          <WhatsAppButton />

          {/* Real-time Cybernetic Backend Warmup Status Dot */}
          <BackendStatus />

          {/* Glowing Futuristic Glass Footer */}
          <Footer />

        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
