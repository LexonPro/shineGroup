import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, User, Sparkles, AlertCircle, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import NoIndex from '../components/NoIndex';
import API from '../utils/api';
import { ADMIN_DASHBOARD_PATH } from '../utils/routes';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const { login, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate(ADMIN_DASHBOARD_PATH, { replace: true });
    }
  }, [loading, isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanUsername = username.trim().toLowerCase();
    if (!cleanUsername || !password) {
      setError('Please enter both username and password.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const res = await API.post('/auth/login', {
        username: cleanUsername,
        password,
      });

      if (res.data?.success && res.data.admin) {
        login(res.data.admin);
        navigate(ADMIN_DASHBOARD_PATH, { replace: true });
      } else {
        setError('Invalid credentials.');
      }
    } catch (err) {
      const status = err.response?.status;
      if (status === 429) {
        setError(err.response?.data?.message || 'Too many failed attempts. Please wait and try again.');
      } else if (status === 401 || status === 400) {
        setError('Invalid credentials.');
      } else {
        setError('Unable to reach the authentication service. Please try again shortly.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-[80vh] flex items-center justify-center px-6 pt-28 pb-16 bg-offWhite">
      <NoIndex />

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 100, damping: 18 }}
        className="w-full max-w-sm bg-brandNavyDark text-white border border-white/5 rounded-2xl p-8 shadow-2xl relative overflow-hidden text-left"
      >
        <div className="absolute top-0 left-0 w-full h-[4px] bg-brandGold"></div>

        <div className="flex flex-col items-center gap-2 mb-8 text-center mt-2">
          <svg className="w-12 h-12 text-brandGold" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <polygon points="50,6 92,30 92,70 50,94 8,70 8,30" stroke="#C5A880" strokeWidth="5" fill="none" strokeLinejoin="round" />
            <polygon points="50,20 78,36 78,64 50,80 22,64 22,36" stroke="#ffffff" strokeWidth="2.5" fill="none" opacity="0.9" strokeLinejoin="round" />
            <path d="M50 32L68 50L50 68L32 50Z" fill="#C5A880" />
          </svg>

          <h1 className="font-outfit font-bold text-xl text-white uppercase tracking-wider mt-4">
            Admin Sign In
          </h1>
          <span className="text-[10px] font-outfit tracking-widest text-brandGold uppercase font-semibold">
            Authorized Personnel Only
          </span>
        </div>

        {error && (
          <div role="alert" className="p-3 mb-6 rounded-lg border border-red-500/20 bg-red-950/30 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5" autoComplete="on">
          <div className="flex flex-col gap-2">
            <label htmlFor="login-username" className="font-outfit text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              Username
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-gray-500 absolute left-3 top-3" aria-hidden="true" />
              <input
                id="login-username"
                name="username"
                type="text"
                required
                autoComplete="username"
                maxLength={40}
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-xs rounded-lg glass-input-dark"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="login-password" className="font-outfit text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-500 absolute left-3 top-3" aria-hidden="true" />
              <input
                id="login-password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                maxLength={72}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-xs rounded-lg glass-input-dark"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full flex items-center justify-center gap-2 py-3.5 mt-2 bg-brandGold hover:bg-brandGoldLight text-brandNavyDark text-xs font-outfit font-bold uppercase tracking-widest rounded-lg transition-all duration-300 disabled:opacity-50"
          >
            {submitting ? (
              <span className="w-4 h-4 border-2 border-brandNavyDark border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                Sign In
              </>
            )}
          </button>
        </form>

        <Link
          to="/"
          className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-gray-400 hover:text-brandGold transition font-outfit"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Website
        </Link>
      </motion.div>
    </div>
  );
};

export default Login;
