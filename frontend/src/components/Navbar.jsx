import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, LayoutDashboard } from 'lucide-react';
import shineGroupLogo from '../assets/shine_group_logo.jpg';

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
    { name: 'Home', path: '/' },
    { name: 'Shine Group of Education', path: '/education' },
    { name: 'Shine Ventures', path: '/ventures' },
    { name: 'Shine Secure Security Service', path: '/security' },
  ];

  // Check if admin is authenticated to show dashboard link
  const token = localStorage.getItem('adminToken');
  const isAdmin = !!token;

  // Render a highly premium logo representing Shine Group
  const Logo = () => (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full overflow-hidden border border-brandGold/30 flex items-center justify-center bg-white shadow-sm shrink-0">
        <img 
          src={shineGroupLogo} 
          alt="Shine Group Logo" 
          className="w-full h-full object-cover" 
        />
      </div>
      <div className="flex flex-col select-none">
        <span className="font-outfit font-extrabold text-lg tracking-wider text-white leading-none">
          SHINE GROUP
        </span>
        <span className="text-[8px] font-outfit tracking-widest text-brandGold uppercase mt-1">
          Building Trust. Creating Value.
        </span>
      </div>
    </div>
  );

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-navbar py-3 shadow-[0_10px_30px_rgba(0,0,0,0.3)]'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Brand Logo */}
        <Link to="/" className="group flex items-center">
          <Logo />
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `relative flex items-center font-outfit text-xs font-semibold tracking-widest uppercase py-2 px-1 transition-colors duration-300 ${
                  isActive ? 'text-brandGold' : 'text-gray-300 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeBorder"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-brandGold"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          {/* Admin / Portal CTA */}
          {isAdmin ? (
            <Link
              to="/admin"
              className="flex items-center gap-1.5 px-5 py-2 rounded bg-brandGold text-brandNavyDark text-xs font-outfit font-bold uppercase tracking-widest transition-all duration-300 hover:bg-brandGoldLight hover:scale-105"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              Admin Panel
            </Link>
          ) : (
            <Link
              to="/login"
              className="text-gray-300 hover:text-brandGold font-outfit text-xs font-semibold tracking-widest uppercase border border-gray-700 hover:border-brandGold px-4 py-2 rounded transition-all duration-300 bg-brandNavyDark/20"
            >
              Portal Login
            </Link>
          )}
        </div>

        {/* Mobile Navigation Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-gray-300 hover:text-brandGold transition duration-300 p-1"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden w-full glass-navbar overflow-hidden border-t border-glassBorder shadow-[0_10px_35px_rgba(0,0,0,0.5)]"
          >
            <div className="flex flex-col gap-4 px-6 py-6 bg-[#070B18]/95">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center font-outfit text-xs font-semibold tracking-widest uppercase py-3 px-4 rounded-md transition-all duration-300 ${
                      isActive
                        ? 'bg-brandNavyLight text-brandGold border-l-4 border-brandGold'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}

              <hr className="border-gray-850 my-2" />

              {isAdmin ? (
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 py-3 rounded bg-brandGold text-brandNavyDark text-xs font-outfit font-bold uppercase tracking-widest"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Admin Panel
                </Link>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="text-center text-gray-300 hover:text-brandGold font-outfit text-xs font-semibold tracking-widest uppercase border border-gray-700 py-3 rounded-md hover:border-brandGold bg-brandNavyDark/20"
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
