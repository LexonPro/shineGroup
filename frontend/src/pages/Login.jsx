import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, User, Sparkles, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // If already authenticated, bypass login and redirect to admin panel
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await API.post('/auth/login', { username, password });
      
      if (res.data.success) {
        // Expose login parameters to global context
        login(res.data.token, res.data.admin);
        navigate('/admin');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Access Denied: Invalid Administrative Credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[80vh] flex items-center justify-center px-6 pt-28 pb-16 bg-offWhite">
      
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 100, damping: 18 }}
        className="w-full max-w-sm bg-brandNavyDark text-white border border-white/5 rounded-2xl p-8 shadow-2xl relative overflow-hidden text-left"
      >
        {/* Gold Accent Top Line */}
        <div className="absolute top-0 left-0 w-full h-[4px] bg-brandGold"></div>

        {/* Brand Icon Header */}
        <div className="flex flex-col items-center gap-2 mb-8 text-center mt-2">
          
          {/* Logo representation */}
          <svg className="w-12 h-12 text-brandGold" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="50,6 92,30 92,70 50,94 8,70 8,30" stroke="#C5A880" strokeWidth="5" fill="none" strokeLinejoin="round"/>
            <polygon points="50,20 78,36 78,64 50,80 22,64 22,36" stroke="#ffffff" strokeWidth="2.5" fill="none" opacity="0.9" strokeLinejoin="round"/>
            <path d="M50 32L68 50L50 68L32 50Z" fill="#C5A880" />
          </svg>

          <h2 className="font-outfit font-bold text-xl text-white uppercase tracking-wider mt-4">
            Portal Sign In
          </h2>
          <span className="text-[10px] font-outfit tracking-widest text-brandGold uppercase font-semibold">
            Administrative Access Only
          </span>
        </div>

        {/* Alert Error Feedbacks */}
        {error && (
          <div className="p-3 mb-6 rounded-lg border border-red-500/20 bg-red-950/20 text-red-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Username Input */}
          <div className="flex flex-col gap-2">
            <label className="font-outfit text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              Terminal Identifier
            </label>
            <div className="relative">
              <User className="w-4.5 h-4.5 text-gray-500 absolute left-3 top-3" />
              <input
                type="text"
                required
                placeholder="e.g. admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-xs rounded-lg glass-input-dark"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="flex flex-col gap-2">
            <label className="font-outfit text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              Security Cipher
            </label>
            <div className="relative">
              <Lock className="w-4.5 h-4.5 text-gray-500 absolute left-3 top-3" />
              <input
                type="password"
                required
                placeholder="e.g. admin123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-xs rounded-lg glass-input-dark"
              />
            </div>
          </div>

          {/* Seed credentials notice */}
          <span className="text-[10px] text-gray-500 font-mono text-center -mt-1 block">
            Developer Defaults: admin / admin123
          </span>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3.5 mt-2 bg-brandGold hover:bg-brandGoldLight text-brandNavyDark text-xs font-outfit font-bold uppercase tracking-widest rounded-lg transition-all duration-300 disabled:opacity-50"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-brandNavyDark border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                Authenticate Session
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;
