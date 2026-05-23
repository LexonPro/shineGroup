import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Menu, X, BookOpen, Sun, Shield, LayoutDashboard, LogOut } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Track scroll depth to adjust background opacity
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/', icon: <Cpu className="w-4 h-4" /> },
    { name: 'Shine Education', path: '/education', icon: <BookOpen className="w-4 h-4" /> },
    { name: 'Shine Ventures', path: '/ventures', icon: <Sun className="w-4 h-4" /> },
    { name: 'Shine Security', path: '/security', icon: <Shield className="w-4 h-4" /> },
  ];

  // Check if admin is authenticated to show dashboard link
  const token = localStorage.getItem('adminToken');
  const isAdmin = !!token;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
        scrolled ? 'glass-navbar py-3 shadow-[0_10px_30px_rgba(0,0,0,0.5)]' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Futuristic Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-tr from-neonPurple to-neonCyan p-[1px] group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full rounded-lg bg-darkCanvas flex items-center justify-center text-neonCyan shadow-neon-inset">
              <Cpu className="w-5 h-5 group-hover:rotate-45 transition-transform duration-500" />
            </div>
            <div className="absolute -inset-0.5 rounded-lg bg-neonCyan opacity-30 blur-sm group-hover:opacity-75 transition duration-300 -z-10"></div>
          </div>
          <div className="flex flex-col">
            <span className="font-orbitron font-black text-lg tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-neonCyan">
              SHINE GROUP
            </span>
            <span className="text-[9px] font-orbitron tracking-widest text-neonPurple -mt-1 uppercase">
              Quantum Horizons
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `relative flex items-center gap-2 font-orbitron text-xs tracking-wider uppercase py-2 px-1 transition-colors duration-300 ${
                  isActive ? 'text-neonCyan font-bold text-glow-cyan' : 'text-gray-400 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.icon}
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeBorder"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-neonCyan to-neonPurple"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          {/* Admin panel link */}
          {isAdmin ? (
            <Link
              to="/admin"
              className="flex items-center gap-1.5 px-4 py-1.5 rounded bg-gradient-to-r from-neonPurple to-neonCyan text-white text-xs font-orbitron uppercase tracking-wider futuristic-btn shadow-neon-purple hover:scale-105 transition-transform duration-300"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              Console
            </Link>
          ) : (
            <Link
              to="/login"
              className="text-gray-400 hover:text-white font-orbitron text-xs tracking-wider uppercase border border-gray-700 hover:border-neonCyan px-3 py-1.5 rounded transition-all duration-300 hover:shadow-[0_0_10px_rgba(0,240,255,0.3)] bg-darkCanvas/40"
            >
              Portal Login
            </Link>
          )}
        </div>

        {/* Mobile Navigation Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-gray-300 hover:text-neonCyan transition duration-300 p-1"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6 animate-pulse" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden w-full glass-navbar overflow-hidden border-t border-glassBorder shadow-[0_10px_35px_rgba(0,0,0,0.6)]"
          >
            <div className="flex flex-col gap-4 px-6 py-6 bg-darkBg/95">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 font-orbitron text-xs tracking-wider uppercase py-2 px-3 rounded-md transition-colors duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-neonPurple/20 to-neonCyan/20 text-neonCyan border-l-2 border-neonCyan'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {link.icon}
                  {link.name}
                </NavLink>
              ))}

              <hr className="border-gray-800 my-2" />

              {isAdmin ? (
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 py-2.5 rounded bg-gradient-to-r from-neonPurple to-neonCyan text-white text-xs font-orbitron uppercase tracking-wider"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Admin Dashboard
                </Link>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="text-center text-gray-400 hover:text-white font-orbitron text-xs tracking-wider uppercase border border-gray-700 py-2.5 rounded-md hover:border-neonCyan hover:shadow-[0_0_10px_rgba(0,240,255,0.3)] bg-darkCanvas/40"
                >
                  Portal Login
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
