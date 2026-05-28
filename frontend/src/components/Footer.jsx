import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUp, Send } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const Logo = () => (
    <div className="flex items-center gap-3">
      <svg className="w-8 h-8 text-brandGold shrink-0" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="50,8 88,30 88,70 50,92 12,70 12,30" stroke="#C5A880" strokeWidth="4.5" fill="none" strokeLinejoin="round"/>
        <polygon points="50,22 76,38 76,62 50,78 24,62 24,38" stroke="#ffffff" strokeWidth="2" fill="none" opacity="0.8" strokeLinejoin="round"/>
        <path d="M50 8V92" stroke="#C5A880" strokeWidth="2" strokeDasharray="3 3"/>
        <path d="M50 35L65 50L50 65L35 50Z" fill="#C5A880" opacity="0.9"/>
      </svg>
      <div className="flex flex-col select-none">
        <span className="font-outfit font-bold text-md tracking-wider text-white leading-none">
          SHINE GROUP
        </span>
        <span className="text-[7px] font-outfit tracking-widest text-brandGold uppercase mt-1">
          Building Trust. Creating Value.
        </span>
      </div>
    </div>
  );

  return (
    <footer className="relative w-full overflow-hidden border-t border-white/5 bg-[#070B18] text-white">
      {/* Fine gold accent line at top */}
      <div className="absolute top-0 left-0 w-full h-[1.5px] bg-[#C5A880]"></div>
      
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Section 1: Logo, Tagline & Socials */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="w-fit">
              <Logo />
            </Link>
            <p className="text-gray-400 text-xs leading-relaxed max-w-sm font-light">
              Shine Group is a diversified organization offering premier services in professional education, clean energy ventures, and high-security defense protocols.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4 mt-2">
              {[
                { 
                  icon: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 8H7v3h2v9h3v-9h3.3l.7-3H12V6c0-.9.7-1 1-1h2V2h-3c-3.4 0-5 1.4-5 4v2z"/>
                    </svg>
                  ), 
                  href: 'https://facebook.com', 
                  color: 'hover:text-[#C5A880] hover:border-[#C5A880]' 
                },
                { 
                  icon: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M18.2 2.4h3.3L14.3 11l8.5 11.3H16L11 15.8l-6 6.5H1.6l7.6-8.7L1 2.4h6.9l4.5 6 5.8-6zM17 20.3h1.8L7.1 4.5H5.1l11.9 15.8z"/>
                    </svg>
                  ), 
                  href: 'https://twitter.com', 
                  color: 'hover:text-[#C5A880] hover:border-[#C5A880]' 
                },
                { 
                  icon: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  ), 
                  href: 'https://linkedin.com', 
                  color: 'hover:text-[#C5A880] hover:border-[#C5A880]' 
                }
              ].map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-9 h-9 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 transition-all duration-300 ${item.color} hover:bg-white/10`}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Section 2: Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="font-outfit font-bold text-xs text-white tracking-widest uppercase">
              Quick Links
            </h4>
            <div className="flex flex-col gap-3.5 text-xs text-gray-450 font-light">
              <Link to="/" className="hover:text-brandGold transition duration-300 hover:translate-x-1 inline-block">
                Home
              </Link>
              <a href="#about" className="hover:text-brandGold transition duration-300 hover:translate-x-1 inline-block">
                About Us
              </a>
              <a href="#services" className="hover:text-brandGold transition duration-300 hover:translate-x-1 inline-block">
                Services
              </a>
              <a href="#divisions" className="hover:text-brandGold transition duration-300 hover:translate-x-1 inline-block">
                Businesses
              </a>
              <a href="#contact" className="hover:text-brandGold transition duration-300 hover:translate-x-1 inline-block">
                Contact Us
              </a>
            </div>
          </div>

          {/* Section 3: Our Businesses */}
          <div className="flex flex-col gap-6">
            <h4 className="font-outfit font-bold text-xs text-white tracking-widest uppercase">
              Our Businesses
            </h4>
            <div className="flex flex-col gap-3.5 text-xs text-gray-450 font-light">
              <Link to="/education" className="hover:text-brandGold transition duration-300 hover:translate-x-1 inline-block">
                Shine Education
              </Link>
              <Link to="/ventures" className="hover:text-brandGold transition duration-300 hover:translate-x-1 inline-block">
                Shine Ventures
              </Link>
              <Link to="/security" className="hover:text-brandGold transition duration-300 hover:translate-x-1 inline-block">
                Shine Security Services
              </Link>
            </div>
          </div>

          {/* Section 4: Contact & Newsletter */}
          <div className="flex flex-col gap-6">
            <h4 className="font-outfit font-bold text-xs text-white tracking-widest uppercase">
              Contact Info
            </h4>
            <div className="flex flex-col gap-4 text-xs text-gray-450 font-light">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brandGold shrink-0" />
                <span>7355578289</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brandGold shrink-0" />
                <span>info@shinegroup.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brandGold shrink-0 mt-0.5" />
                <span>India</span>
              </div>

              {/* Newsletter Form */}
              <div className="flex flex-col gap-2 mt-2">
                <span className="text-[10px] text-gray-450 font-outfit uppercase tracking-widest font-semibold">Newsletter</span>
                <form onSubmit={(e) => e.preventDefault()} className="flex items-center w-full max-w-[280px]">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    required
                    className="w-full px-3 py-2 text-xs rounded-l-md glass-input-dark border-r-0 border-white/10"
                  />
                  <button
                    type="submit"
                    className="p-2.5 rounded-r-md bg-brandGold text-brandNavyDark hover:bg-brandGoldLight transition duration-300 shrink-0"
                    aria-label="Subscribe"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            </div>
          </div>

        </div>

        {/* Divider */}
        <hr className="border-white/5 my-10" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 text-[11px] text-gray-500 font-outfit px-6 pb-10">
          <span>&copy; {new Date().getFullYear()} Shine Group. All Rights Reserved.</span>
          
          <div className="flex items-center gap-6">
            <Link to="/login" className="hover:text-brandGold transition">Privacy Policy</Link>
            <span className="text-gray-700">|</span>
            <Link to="/login" className="hover:text-brandGold transition">Terms &amp; Conditions</Link>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-gray-400 hover:text-brandGold hover:border-brandGold transition-all duration-300"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Scroll Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
