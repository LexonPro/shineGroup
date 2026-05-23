import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, Lock, User, Sparkles, AlertCircle } from 'lucide-react';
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
      setError(err.response?.data?.message || 'Access Denied: Invalid Authentication');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[75vh] flex items-center justify-center px-6">
      {/* Sci-Fi Grid lines */}
      <div className="absolute inset-0 cyber-grid -z-20 pointer-events-none opacity-20"></div>
      
      {/* Glowing core bg */}
      <div className="absolute w-[350px] h-[350px] radial-glow -z-10 opacity-70"></div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 80, damping: 15 }}
        className="w-full max-w-sm glass-card border border-glassBorder rounded-xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden"
      >
        {/* Glow neon top strip */}
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-neonPurple to-neonCyan"></div>

        {/* Brand Icon Header */}
        <div className="flex flex-col items-center gap-2 mb-8 text-center">
          <div className="relative flex items-center justify-center w-12 h-12 rounded bg-gradient-to-tr from-neonPurple to-neonCyan p-[1px] shadow-neon-purple animate-pulse-glow">
            <div className="w-full h-full rounded bg-darkCanvas flex items-center justify-center text-neonCyan">
              <Cpu className="w-6 h-6" />
            </div>
          </div>
          <h2 className="font-orbitron font-extrabold text-lg text-white uppercase tracking-widest mt-2 text-glow-cyan">
            PORTAL SIGN IN
          </h2>
          <span className="text-[9px] font-orbitron tracking-widest text-neonPurple uppercase -mt-1 font-semibold">
            Administrative Access Only
          </span>
        </div>

        {/* Input validations error alerts */}
        {error && (
          <div className="p-3 mb-6 rounded border border-red-500/30 bg-red-950/20 text-red-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Username Input */}
          <div className="flex flex-col gap-2">
            <label className="font-orbitron text-[10px] text-gray-400 uppercase tracking-widest">
              Terminal Identifier
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
              <input
                type="text"
                required
                placeholder="e.g. admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-xs rounded glass-input border border-glassBorder"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="flex flex-col gap-2">
            <label className="font-orbitron text-[10px] text-gray-400 uppercase tracking-widest">
              Security Cipher
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
              <input
                type="password"
                required
                placeholder="e.g. admin123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-xs rounded glass-input border border-glassBorder"
              />
            </div>
          </div>

          {/* Seed credentials notice */}
          <span className="text-[9px] text-gray-500 font-mono text-center -mt-1">
            Developer Defaults: admin / admin123
          </span>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-neonPurple to-neonCyan hover:scale-[1.02] text-white text-xs font-orbitron uppercase tracking-widest font-semibold rounded futuristic-btn shadow-neon-purple mt-2 disabled:opacity-50"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
                Authenticate Terminal
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;
