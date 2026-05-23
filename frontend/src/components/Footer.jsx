import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative w-full overflow-hidden border-t border-glassBorder bg-darkCanvas/80 backdrop-blur-md mt-24">
      {/* Visual cybernetic accent lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neonCyan to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Section 1: Logo & Tagline */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2 group w-fit">
              <div className="relative flex items-center justify-center w-8 h-8 rounded bg-gradient-to-tr from-neonPurple to-neonCyan p-[1px]">
                <div className="w-full h-full rounded bg-darkCanvas flex items-center justify-center text-neonCyan">
                  <Cpu className="w-4 h-4" />
                </div>
              </div>
              <span className="font-orbitron font-extrabold text-md tracking-wider text-white">
                SHINE GROUP
              </span>
            </Link>
            <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
              Empowering Education, Business & Security. We are a pioneering consortium spearheading multi-sector technological evolution and next-gen operational security.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4 mt-2">
              {[
                { 
                  icon: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 8H7v3h2v9h3v-9h3.3l.7-3H12V6c0-.9.7-1 1-1h2V2h-3c-3.4 0-5 1.4-5 4v2z"/>
                    </svg>
                  ), 
                  href: 'https://facebook.com', 
                  color: 'hover:text-[#1877F2] hover:shadow-[0_0_10px_rgba(24,119,242,0.5)]' 
                },
                { 
                  icon: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M18.2 2.4h3.3L14.3 11l8.5 11.3H16L11 15.8l-6 6.5H1.6l7.6-8.7L1 2.4h6.9l4.5 6 5.8-6zM17 20.3h1.8L7.1 4.5H5.1l11.9 15.8z"/>
                    </svg>
                  ), 
                  href: 'https://twitter.com', 
                  color: 'hover:text-[#1DA1F2] hover:shadow-[0_0_10px_rgba(29,161,242,0.5)]' 
                },
                { 
                  icon: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  ), 
                  href: 'https://linkedin.com', 
                  color: 'hover:text-[#0A66C2] hover:shadow-[0_0_10px_rgba(10,102,194,0.5)]' 
                }
              ].map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-8 h-8 rounded-md bg-white/5 border border-glassBorder flex items-center justify-center text-gray-400 transition-all duration-300 ${item.color} hover:bg-white/10 hover:border-transparent`}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Section 2: Division Navigation */}
          <div className="flex flex-col gap-4">
            <h4 className="font-orbitron font-semibold text-xs text-white tracking-widest uppercase text-glow-cyan">
              Sectors
            </h4>
            <div className="flex flex-col gap-2.5 text-xs text-gray-400">
              <Link to="/education" className="hover:text-neonCyan transition duration-300 hover:translate-x-1 inline-block">
                Shine Education
              </Link>
              <Link to="/ventures" className="hover:text-neonCyan transition duration-300 hover:translate-x-1 inline-block">
                Shine Ventures (Solar)
              </Link>
              <Link to="/security" className="hover:text-neonCyan transition duration-300 hover:translate-x-1 inline-block">
                Shine Security Services
              </Link>
            </div>
          </div>

          {/* Section 3: Legal & Resources */}
          <div className="flex flex-col gap-4">
            <h4 className="font-orbitron font-semibold text-xs text-white tracking-widest uppercase text-glow-purple">
              Console Portal
            </h4>
            <div className="flex flex-col gap-2.5 text-xs text-gray-400">
              <Link to="/login" className="hover:text-neonPurple transition duration-300 hover:translate-x-1 inline-block">
                Administrative Terminal
              </Link>
              <Link to="/admin" className="hover:text-neonPurple transition duration-300 hover:translate-x-1 inline-block">
                Core Command Center
              </Link>
              <a href="#about" className="hover:text-neonPurple transition duration-300 hover:translate-x-1 inline-block">
                Global Operations
              </a>
            </div>
          </div>

          {/* Section 4: Contact Information */}
          <div className="flex flex-col gap-4">
            <h4 className="font-orbitron font-semibold text-xs text-white tracking-widest uppercase text-glow-green">
              Headquarters
            </h4>
            <div className="flex flex-col gap-3 text-xs text-gray-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-neonGreen shrink-0 mt-0.5" />
                <span>101 Cyber Heights, 4th Block, Silicon Valley, CA 94025</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-neonGreen shrink-0" />
                <span>+1 555-0100 (HQ Support)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-neonGreen shrink-0" />
                <span>inquiries@shinegroup.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Divider */}
        <hr className="border-glassBorder my-10" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-gray-500 font-orbitron">
          <span>&copy; {new Date().getFullYear()} SHINE GROUP. All operations authenticated under standard protocol.</span>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 border border-glassBorder text-gray-400 hover:text-neonCyan hover:border-neonCyan transition-all duration-300"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Ascend Terminal</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
