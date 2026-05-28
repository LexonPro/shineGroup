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
        {/* Sunburst Rays rising from the cap */}
        <g opacity="0.85">
          <path d="M50 8 L50 2" stroke="#C5A880" strokeWidth="2" strokeLinecap="round"/>
          <path d="M38 10 L34 4" stroke="#C5A880" strokeWidth="2" strokeLinecap="round"/>
          <path d="M62 10 L66 4" stroke="#C5A880" strokeWidth="2" strokeLinecap="round"/>
          <path d="M28 17 L22 12" stroke="#C5A880" strokeWidth="2" strokeLinecap="round"/>
          <path d="M72 17 L78 12" stroke="#C5A880" strokeWidth="2" strokeLinecap="round"/>
          <path d="M20 28 L13 25" stroke="#C5A880" strokeWidth="2" strokeLinecap="round"/>
          <path d="M80 28 L87 25" stroke="#C5A880" strokeWidth="2" strokeLinecap="round"/>
        </g>

        {/* Mortarboard Hat (Graduation Cap) */}
        {/* Diamond Top */}
        <polygon points="50,18 85,30 50,42 15,30" fill="#C5A880" stroke="#9A7B56" strokeWidth="1.5" strokeLinejoin="round"/>
        <polygon points="50,21 78,30 50,39 22,30" fill="#E6CFA3"/>

        {/* Cap Skull/Base */}
        <path d="M32 36 V45 C32 52, 68 52, 68 45 V36" fill="#C5A880" stroke="#9A7B56" strokeWidth="1" strokeLinejoin="round"/>
        
        {/* Tassel */}
        <path d="M50 30 L28 38 V46" stroke="#FFFFFF" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="28" cy="48" r="2" fill="#E6CFA3" />

        {/* Stylized Open Book / Wings Emblem below (forming a gold shield) */}
        <path d="M15 54 C15 54, 30 50, 50 56 C70 50, 85 54, 85 54 C85 54, 90 72, 50 88 C10 72, 15 54, 15 54 Z" fill="#C5A880" opacity="0.9" stroke="#9A7B56" strokeWidth="1.5" strokeLinejoin="round"/>
        
        {/* Inside pages lines (forming open pages) */}
        <path d="M50 56 V88" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round"/>
        <path d="M25 61 C35 58, 45 61, 45 61" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.85"/>
        <path d="M75 61 C65 58, 55 61, 55 61" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.85"/>
        <path d="M23 68 C33 65, 45 68, 45 68" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.85"/>
        <path d="M77 68 C67 65, 55 68, 55 68" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.85"/>
        <path d="M22 75 C32 72, 45 75, 45 75" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.85"/>
        <path d="M78 75 C68 72, 55 75, 55 75" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.85"/>
      </svg>
      <div className="flex flex-col select-none">
        <span className="font-outfit font-extrabold text-md tracking-wider text-white leading-none">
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
                Shine Group of Education
              </Link>
              <Link to="/ventures" className="hover:text-brandGold transition duration-300 hover:translate-x-1 inline-block">
                Shine Ventures
              </Link>
              <Link to="/security" className="hover:text-brandGold transition duration-300 hover:translate-x-1 inline-block">
                Shine Secure Service
              </Link>
            </div>
          </div>

          {/* Section 4: Contact & Newsletter */}
          <div className="flex flex-col gap-6">
            <h4 className="font-outfit font-bold text-xs text-white tracking-widest uppercase">
              Contact Info
            </h4>
            <div className="flex flex-col gap-4 text-xs text-gray-450 font-light">
              <div className="flex flex-col gap-2.5">
                <div className="flex items-start gap-2.5">
                  <Phone className="w-3.5 h-3.5 text-brandGold shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold font-outfit">Education</span>
                    <span className="font-outfit text-white">+91 8176991385</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Phone className="w-3.5 h-3.5 text-brandGold shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold font-outfit">Ventures</span>
                    <span className="font-outfit text-white">+91 7355578289</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Phone className="w-3.5 h-3.5 text-brandGold shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold font-outfit">Secure Service</span>
                    <span className="font-outfit text-white">+91 8887192782</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 border-t border-white/5 pt-2.5">
                  <svg className="w-3.5 h-3.5 text-brandGold shrink-0 mt-0.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.453L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.858.002-2.635-1.023-5.11-2.887-6.978C16.578 1.94 14.104.916 11.474.915 6.038.915 1.619 5.335 1.615 10.772c-.001 1.702.453 3.361 1.314 4.816l-.972 3.553 3.639-.954z"/>
                  </svg>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-emerald-500 uppercase tracking-widest font-semibold font-outfit">Common WhatsApp</span>
                    <span className="font-outfit text-emerald-450 font-bold">+91 8176991385</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 mt-1.5">
                <Mail className="w-4 h-4 text-brandGold shrink-0" />
                <span className="break-all">shinegroupofeducation7@gmail.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brandGold shrink-0 mt-0.5" />
                <span className="leading-relaxed">48A- Bhandari, Railway Station Road, Behind Bhandari Police Chowki, Near Reliance Tower, Sadar, Jaunpur- 222001 (U.P.)</span>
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
          <div className="flex flex-col gap-1 sm:items-start items-center">
            <span>&copy; {new Date().getFullYear()} Shine Group. All Rights Reserved.</span>
            <span className="text-[10px] text-gray-600">Reg. No. UP-38-0025187 | Since 2015</span>
          </div>
          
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
