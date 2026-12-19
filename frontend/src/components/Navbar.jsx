import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ADMIN_DASHBOARD_PATH } from '../utils/routes';
import shineGroupLogo from '../assets/shine_group_logo.jpg';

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

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shine Group of Education', path: '/education' },
    { name: 'Shine Ventures', path: '/ventures' },
    { name: 'Shine Secure Security Service', path: '/security' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-navbar py-3 shadow-[0_10px_30px_rgba(0,0,0,0.3)]'
          : 'bg-brandNavyDark/80 backdrop-blur-md py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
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

          {/* Admin Panel link is only rendered for an already verified admin session */}
          {isAuthenticated && (
            <Link
              to={ADMIN_DASHBOARD_PATH}
              className="flex items-center gap-1.5 px-5 py-2 rounded bg-brandGold text-brandNavyDark text-xs font-outfit font-bold uppercase tracking-widest transition-all duration-300 hover:bg-brandGoldLight hover:scale-105"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              Admin Panel
            </Link>
          )}
        </div>

        {/* Mobile Navigation Menu Toggle */}
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="lg:hidden text-gray-300 hover:text-brandGold transition duration-300 p-1"
          aria-label="Toggle Menu"
          aria-expanded={isOpen}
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

              {isAuthenticated && (
                <>
                  <hr className="border-gray-800 my-2" />
                  <Link
                    to={ADMIN_DASHBOARD_PATH}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-2 py-3 rounded bg-brandGold text-brandNavyDark text-xs font-outfit font-bold uppercase tracking-widest"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Admin Panel
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
