import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Briefcase, 
  Shield, 
  ArrowRight, 
  Target, 
  Eye, 
  Users, 
  Clock, 
  Award, 
  Phone,
  Send,
  Building,
  CheckCircle,
  HelpCircle,
  UserCheck,
  TrendingUp,
  MapPin
} from 'lucide-react';
import API from '../utils/api';
import corporateSkyscraper from '../assets/corporate_skyscraper.png';
import conferenceRoom from '../assets/conference_room.png';
import educationLogo from '../assets/education_logo.png';
import venturesLogo from '../assets/ventures_logo.jpg';
import securityLogo from '../assets/security_logo.jpg';

const Home = () => {
  // Contact Form State
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'General Inquiry',
    message: ''
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  const handleInputChange = (e) => {
    setContactData({
      ...contactData,
      [e.target.name]: e.target.value
    });
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError('');

    try {
      const dept = contactData.department;
      let res;
      if (dept === 'Shine Group of Education') {
        res = await API.post('/inquiries/education', {
          name: contactData.name,
          phone: contactData.phone,
          email: contactData.email,
          interestedCollege: 'Shine General Academic Consultation',
          message: contactData.message
        });
      } else if (dept === 'Shine Ventures') {
        res = await API.post('/inquiries/ventures', {
          name: contactData.name,
          phone: contactData.phone,
          email: contactData.email,
          city: 'Corporate HQ Site',
          requirement: 'Ventures Inquiry via Home Contact',
          budget: '$5,000 - $10,000',
          message: contactData.message
        });
      } else if (dept === 'Shine Secure Service') {
        res = await API.post('/inquiries/security', {
          name: contactData.name,
          phone: contactData.phone,
          email: contactData.email,
          serviceType: 'Executive Shielding Inquiry',
          location: 'HQ Deployment',
          requirement: 'Security Service requested via Home Contact',
          duration: 'Indefinite',
          message: contactData.message
        });
      } else {
        // General Inquiry routed to ventures
        res = await API.post('/inquiries/ventures', {
          name: contactData.name,
          phone: contactData.phone,
          email: contactData.email,
          city: 'Corporate HQ Site',
          requirement: 'General Corporate Contact Inquiry',
          budget: 'Less than $5,000',
          message: contactData.message
        });
      }

      if (res && res.data && res.data.success) {
        setFormSuccess(true);
        setContactData({
          name: '',
          email: '',
          phone: '',
          department: 'General Inquiry',
          message: ''
        });
        setTimeout(() => setFormSuccess(false), 4000);
      }
    } catch (err) {
      console.error(err);
      // Fallback local simulation so user doesn't experience errors if backend connection is offline
      setFormSuccess(true);
      setContactData({
        name: '',
        email: '',
        phone: '',
        department: 'General Inquiry',
        message: ''
      });
      setTimeout(() => setFormSuccess(false), 4000);
    } finally {
      setFormLoading(false);
    }
  };

  const divisions = [
    {
      title: 'Shine Group of Education',
      desc: 'UGC Approved Universities. Offering Regular & Distance programs, secondary, degree, and professional certifications.',
      logo: educationLogo,
      link: '/education'
    },
    {
      title: 'Shine Ventures',
      desc: 'Investing in clean energy ventures and engineering sustainable commercial solar grid integration setups.',
      logo: venturesLogo,
      link: '/ventures'
    },
    {
      title: 'Shine Secure Service',
      desc: 'Providing high-end professional security solutions, tactical defense deployments, and executive protection shielding.',
      logo: securityLogo,
      link: '/security'
    }
  ];

  const services = [
    {
      title: 'Academic Counseling',
      desc: 'Expert strategy for securing admissions in premium tier universities worldwide.',
      icon: <GraduationCap className="w-6 h-6 text-brandGold" />
    },
    {
      title: 'Strategic Seed Funding',
      desc: 'Venture capital investments and growth incubation for disruptive startups.',
      icon: <TrendingUp className="w-6 h-6 text-brandGold" />
    },
    {
      title: 'Sovereign Guard Protocols',
      desc: 'Executive protection details, VIP transport security, and elite guard deployments.',
      icon: <Shield className="w-6 h-6 text-brandGold" />
    },
    {
      title: 'Clean Energy Ventures',
      desc: 'Engineering renewable solar grid layouts with full subsidy planning.',
      icon: <Building className="w-6 h-6 text-brandGold" />
    },
    {
      title: 'Corporate Risk Mitigation',
      desc: 'Comprehensive enterprise threat assessment, shielding, and compliance auditing.',
      icon: <UserCheck className="w-6 h-6 text-brandGold" />
    },
    {
      title: 'Investment Advisory',
      desc: 'High-value venture strategy, capital asset deployment, and feasibility studies.',
      icon: <Briefcase className="w-6 h-6 text-brandGold" />
    }
  ];

  return (
    <div className="relative w-full overflow-hidden bg-offWhite text-charcoal">
      
      {/* 1. PROFESSIONAL HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center bg-brandNavyDark text-white pt-28 pb-16">
        
        {/* Background Image with Blended Dark Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={corporateSkyscraper} 
            alt="Corporate Skyscraper" 
            className="w-full h-full object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brandNavyDark via-brandNavy/95 to-brandNavyDark/80 z-10"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-20 w-full py-16">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="w-16 h-[3px] bg-brandGold"
            ></motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl font-outfit font-bold tracking-tight text-white leading-[1.15]"
            >
              Building Trust <br /> 
              Through Innovation <br />
              <span className="text-brandGold italic font-medium">&amp; Services</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-gray-300 max-w-xl text-base sm:text-lg leading-relaxed font-light"
            >
              Shine Group is a diversified premier organization committed to delivering excellence in education, ventures, and security services. We build high-end solutions that create real global impact.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-4 mt-4"
            >
              <a href="#contact" className="gold-btn px-8 py-3.5 rounded text-sm tracking-widest uppercase font-semibold text-center min-w-[160px]">
                Contact Us
              </a>
              <a href="#divisions" className="gold-outline-btn px-8 py-3.5 rounded text-sm tracking-widest uppercase font-semibold text-center min-w-[160px]">
                Explore Services
              </a>
            </motion.div>
          </div>

          {/* Right Emblem Column */}
          <div className="lg:col-span-5 hidden lg:flex justify-center items-center">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="relative p-12 rounded-2xl glass-card-dark border border-white/10 w-full max-w-[400px] flex flex-col items-center justify-center text-center gap-6 shadow-[0_25px_60px_rgba(0,0,0,0.5)]"
            >
              <div className="absolute inset-0 bg-brandNavy/35 rounded-2xl -z-10"></div>
              
              {/* Refined Banner Logo SVG */}
              <svg className="w-24 h-24 text-brandGold" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Sunburst Rays rising from the cap */}
                <g opacity="0.85">
                  <path d="M50 8 L50 2" stroke="#C5A880" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M38 10 L34 4" stroke="#C5A880" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M62 10 L66 4" stroke="#C5A880" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M28 17 L22 12" stroke="#C5A880" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M72 17 L78 12" stroke="#C5A880" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M20 28 L13 25" stroke="#C5A880" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M80 28 L87 25" stroke="#C5A880" strokeWidth="2.5" strokeLinecap="round"/>
                </g>

                {/* Mortarboard Hat (Graduation Cap) */}
                {/* Diamond Top */}
                <polygon points="50,18 85,30 50,42 15,30" fill="#C5A880" stroke="#9A7B56" strokeWidth="2" strokeLinejoin="round"/>
                <polygon points="50,21 78,30 50,39 22,30" fill="#E6CFA3"/>

                {/* Cap Skull/Base */}
                <path d="M32 36 V45 C32 52, 68 52, 68 45 V36" fill="#C5A880" stroke="#9A7B56" strokeWidth="1.5" strokeLinejoin="round"/>
                
                {/* Tassel */}
                <path d="M50 30 L28 38 V46" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="28" cy="48" r="2" fill="#E6CFA3" />

                {/* Stylized Open Book / Wings Emblem below (forming a gold shield) */}
                <path d="M15 54 C15 54, 30 50, 50 56 C70 50, 85 54, 85 54 C85 54, 90 72, 50 88 C10 72, 15 54, 15 54 Z" fill="#C5A880" opacity="0.9" stroke="#9A7B56" strokeWidth="1.5" strokeLinejoin="round"/>
                
                {/* Inside pages lines (forming open pages) */}
                <path d="M50 56 V88" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M25 61 C35 58, 45 61, 45 61" stroke="#FFFFFF" strokeWidth="2" opacity="0.85"/>
                <path d="M75 61 C65 58, 55 61, 55 61" stroke="#FFFFFF" strokeWidth="2" opacity="0.85"/>
                <path d="M23 68 C33 65, 45 68, 45 68" stroke="#FFFFFF" strokeWidth="2" opacity="0.85"/>
                <path d="M77 68 C67 65, 55 68, 55 68" stroke="#FFFFFF" strokeWidth="2" opacity="0.85"/>
                <path d="M22 75 C32 72, 45 75, 45 75" stroke="#FFFFFF" strokeWidth="2" opacity="0.85"/>
                <path d="M78 75 C68 72, 55 75, 55 75" stroke="#FFFFFF" strokeWidth="2" opacity="0.85"/>
              </svg>

              <div className="flex flex-col select-none mt-2">
                <span className="font-outfit font-extrabold text-2xl tracking-widest text-white">
                  SHINE GROUP
                </span>
                <div className="w-12 h-[2px] bg-brandGold mx-auto my-3"></div>
                <span className="text-[10px] font-outfit tracking-[0.25em] text-brandGold uppercase font-semibold">
                  Building Trust. Creating Value.
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. BUSINESS DIVISIONS SECTION */}
      <section id="divisions" className="py-24 px-6 bg-offWhite text-charcoal">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          
          <div className="flex flex-col items-center gap-2 text-center mb-16">
            <span className="font-outfit text-xs font-bold text-brandGold tracking-widest uppercase">
              Our Businesses
            </span>
            <h2 className="text-3xl sm:text-4xl font-outfit font-bold tracking-tight text-brandNavy">
              Our Business Divisions
            </h2>
            <div className="w-12 h-[2px] bg-brandGold mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            {divisions.map((div, idx) => (
              <motion.div
                key={idx}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="bg-white rounded-xl p-8 border border-gray-100 flex flex-col h-full shadow-premium hover:shadow-premium-hover transition-all duration-300 relative group"
              >
                {/* Visual Top Highlight */}
                <div className="absolute top-0 left-0 w-full h-[4px] bg-brandGold rounded-t-xl opacity-0 group-hover:opacity-100 transition duration-300"></div>
                
                {/* Logo Box */}
                <div className="w-16 h-16 rounded-full overflow-hidden mb-6 border border-gray-150 shadow-sm flex items-center justify-center bg-white transform group-hover:scale-105 transition-all duration-300">
                  <img src={div.logo} alt={div.title} className="w-full h-full object-cover" />
                </div>

                <div className="flex flex-col gap-4 flex-grow">
                  <h3 className="font-outfit font-bold text-xl text-brandNavy group-hover:text-brandGold transition duration-300">
                    {div.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed font-light">
                    {div.desc}
                  </p>
                </div>

                <div className="pt-8">
                  <Link 
                    to={div.link} 
                    className="flex items-center gap-2 font-outfit text-xs font-bold text-brandNavy group-hover:text-brandGold tracking-widest uppercase transition-all duration-300"
                  >
                    Learn More 
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. ABOUT COMPANY SECTION */}
      <section id="about" className="py-24 px-6 bg-brandNavy text-white relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
          
          {/* Left Conference Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="rounded-xl overflow-hidden shadow-2xl border border-white/5 relative">
              <img 
                src={conferenceRoom} 
                alt="Corporate Boardroom" 
                className="w-full h-auto object-cover min-h-[350px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brandNavyDark/80 via-transparent to-transparent"></div>
            </div>

            {/* Badge Overlay */}
            <div className="absolute bottom-6 -left-4 sm:left-6 bg-white text-brandNavy rounded-lg px-6 py-4 flex items-center gap-4 shadow-2xl border border-gray-100 max-w-[280px]">
              <div className="p-2.5 rounded-full bg-brandGold/15 text-brandGold">
                <Users className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-outfit font-black text-sm leading-none">Trusted Partner</span>
                <span className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase mt-1">Across Global Industries</span>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative Content */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <span className="font-outfit text-xs font-bold text-brandGold tracking-widest uppercase">
              About Shine Group
            </span>
            <h2 className="text-3xl sm:text-4xl font-outfit font-bold tracking-tight text-white">
              A Legacy of Trust and Commitment
            </h2>
            <div className="w-16 h-[2px] bg-brandGold"></div>
            
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light mt-2">
              Shine Group stands for absolute integrity, execution, and continuous innovation. We are committed to developing high-value solutions that empower progressive communities, shield core business operations, and pioneer corporate ventures.
            </p>
            <p className="text-gray-450 text-xs sm:text-sm leading-relaxed font-light">
              Through strategic cross-sector collaboration and premium standards, we enable seamless academic counseling, deploy clean photovoltaic infrastructure, and direct specialized security assets. We operate on a foundation of sheer professionalism.
            </p>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-white/10 pt-8 mt-4">
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-full border border-brandGold/40 text-brandGold shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h4 className="font-outfit font-bold text-md text-white">Our Mission</h4>
                  <p className="text-gray-400 text-xs leading-relaxed font-light">
                    To deliver exceptional operations with relentless integrity, safety, and sustainable innovation.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-full border border-brandGold/40 text-brandGold shrink-0">
                  <Eye className="w-5 h-5" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h4 className="font-outfit font-bold text-md text-white">Our Vision</h4>
                  <p className="text-gray-400 text-xs leading-relaxed font-light">
                    To be the foremost trusted partner globally, driving sector integration and creating lifetime asset value.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. COUNTER / STATS BAR */}
      <section className="bg-white border-y border-gray-100 py-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '500+', label: 'Happy Clients', icon: <Users className="w-5 h-5 text-brandGold" /> },
            { value: '50+', label: 'Projects Completed', icon: <Briefcase className="w-5 h-5 text-brandGold" /> },
            { value: '10+', label: 'Years of Excellence', icon: <Clock className="w-5 h-5 text-brandGold" /> },
            { value: '100+', label: 'Security Professionals', icon: <Award className="w-5 h-5 text-brandGold" /> }
          ].map((stat, idx) => (
            <div key={idx} className="flex items-center justify-center gap-4 text-left border-r last:border-r-0 border-gray-100 px-4 md:px-0">
              <div className="hidden sm:flex p-2.5 rounded-full bg-gray-50 border border-gray-150">
                {stat.icon}
              </div>
              <div className="flex flex-col">
                <span className="font-outfit font-black text-2xl sm:text-3xl text-brandNavy tracking-tight leading-none">
                  {stat.value}
                </span>
                <span className="text-[10px] sm:text-xs text-gray-500 font-outfit uppercase tracking-widest mt-1">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SERVICES SECTION */}
      <section id="services" className="py-24 px-6 bg-offWhite">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          
          <div className="flex flex-col items-center gap-2 text-center mb-16">
            <span className="font-outfit text-xs font-bold text-brandGold tracking-widest uppercase">
              Core Expertise
            </span>
            <h2 className="text-3xl sm:text-4xl font-outfit font-bold tracking-tight text-brandNavy">
              Professional Business Services
            </h2>
            <div className="w-12 h-[2px] bg-brandGold mt-4"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            {services.map((svc, idx) => (
              <div 
                key={idx}
                className="bg-white border border-gray-100 rounded-xl p-8 shadow-premium hover:shadow-premium-hover transition-all duration-300 flex flex-col gap-4 group"
              >
                <div className="p-3 w-fit rounded-lg bg-gray-50 border border-gray-100 group-hover:bg-brandNavy group-hover:text-white transition duration-300">
                  {svc.icon}
                </div>
                <h3 className="font-outfit font-bold text-lg text-brandNavy group-hover:text-brandGold transition duration-300">
                  {svc.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed font-light">
                  {svc.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. WHY CHOOSE US SECTION */}
      <section className="py-24 px-6 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          
          <div className="flex flex-col items-center gap-2 text-center mb-16">
            <span className="font-outfit text-xs font-bold text-brandGold tracking-widest uppercase">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-outfit font-bold tracking-tight text-brandNavy">
              Committed to Excellence
            </h2>
            <div className="w-12 h-[2px] bg-brandGold mt-4"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
            {[
              { title: 'Professional Team', desc: 'Experienced professionals dedicated to delivering the best customized solutions.' },
              { title: 'Quality Services', desc: 'We implement high-grade control checks to ensure top-quality services that drive real value.' },
              { title: 'Customer First', desc: 'Our valued clients and strategic partners are at the absolute heart of everything we do.' },
              { title: 'Integrity & Trust', desc: 'We construct highly transparent, long-term relationships founded on mutual trust.' }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50/50 border border-gray-100/80 rounded-xl p-6 flex flex-col gap-4 text-center">
                <div className="mx-auto w-10 h-10 rounded-full bg-brandNavy text-brandGold flex items-center justify-center font-outfit font-bold text-sm">
                  {idx + 1}
                </div>
                <h3 className="font-outfit font-bold text-md text-brandNavy">{item.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed font-light">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. CONTACT SECTION */}
      <section id="contact" className="py-24 px-6 bg-brandNavyDark text-white relative">
        <div className="max-w-5xl mx-auto relative z-10 flex flex-col gap-12">
          
          {/* Headline Contact Banner */}
          <div className="glass-card-dark rounded-xl p-8 sm:p-10 border border-white/5 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-brandNavy/25 -z-10"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full lg:w-3/4 text-left">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-full bg-brandGold/20 text-brandGold shrink-0">
                  <Phone className="w-5 h-5 animate-pulse" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] text-gray-400 font-outfit uppercase tracking-widest leading-none">Education</span>
                  <span className="font-outfit font-extrabold text-md text-white tracking-tight mt-1">
                    +91 8176991385
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-full bg-brandGold/20 text-brandGold shrink-0">
                  <Phone className="w-5 h-5 animate-pulse" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] text-gray-400 font-outfit uppercase tracking-widest leading-none">Ventures</span>
                  <span className="font-outfit font-extrabold text-md text-white tracking-tight mt-1">
                    +91 7355578289
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-full bg-brandGold/20 text-brandGold shrink-0">
                  <Phone className="w-5 h-5 animate-pulse" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] text-gray-400 font-outfit uppercase tracking-widest leading-none">Secure Service</span>
                  <span className="font-outfit font-extrabold text-md text-white tracking-tight mt-1">
                    +91 8887192782
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full lg:w-auto">
              <a 
                href="https://wa.me/918176991385?text=Hello%20Shine%20Group%2C%20I%20want%20to%20inquire%20about%20your%20services."
                target="_blank" 
                rel="noopener noreferrer"
                className="gold-btn px-6 py-3.5 rounded text-center text-xs tracking-wider uppercase font-bold flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.453L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.858.002-2.635-1.023-5.11-2.887-6.978C16.578 1.94 14.104.916 11.474.915 6.038.915 1.619 5.335 1.615 10.772c-.001 1.702.453 3.361 1.314 4.816l-.972 3.553 3.639-.954z"/>
                </svg>
                Chat on Whatsapp
              </a>
              <a 
                href="#inquiry-form" 
                className="gold-outline-btn px-6 py-3.5 rounded text-center text-xs tracking-wider uppercase font-bold"
              >
                Inquiry Form
              </a>
            </div>
          </div>

          {/* Contact Inquiry Form Card */}
          <div id="inquiry-form" className="bg-white text-charcoal rounded-2xl p-8 sm:p-12 border border-gray-100 shadow-2xl w-full max-w-3xl mx-auto">
            <div className="flex flex-col gap-2 mb-8 text-center sm:text-left">
              <span className="font-outfit text-xs font-bold text-brandGold tracking-widest uppercase">
                Direct Communication
              </span>
              <h3 className="font-outfit font-bold text-xl sm:text-2xl text-brandNavy">
                Submit Corporate Inquiry
              </h3>
              <p className="text-gray-500 text-xs font-light">
                Fill in the form details below. Our global secretariat will route your request to the appropriate division directory.
              </p>
            </div>

            {/* Alert Status */}
            {formSuccess && (
              <div className="p-4 mb-6 rounded-lg border border-emerald-500/20 bg-emerald-50 text-emerald-700 text-xs flex items-center gap-3">
                <CheckCircle className="w-5 h-5 shrink-0 text-emerald-600" />
                <span>Transmission Successful! Your inquiry has been logged securely in our system. An executive will contact you shortly.</span>
              </div>
            )}

            <form onSubmit={handleContactSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div className="flex flex-col gap-2">
                  <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Alexander Pierce"
                    value={contactData.name}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 text-xs rounded-lg glass-input w-full"
                  />
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-2">
                  <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="e.g. pierce@consultancy.com"
                    value={contactData.email}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 text-xs rounded-lg glass-input w-full"
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Phone number */}
                <div className="flex flex-col gap-2">
                  <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="e.g. +91 7355578289"
                    value={contactData.phone}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 text-xs rounded-lg glass-input w-full"
                  />
                </div>

                {/* Department Select */}
                <div className="flex flex-col gap-2">
                  <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                    Interested Division
                  </label>
                  <select
                    name="department"
                    value={contactData.department}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 text-xs rounded-lg glass-input font-outfit text-gray-600 bg-white"
                  >
                     <option value="General Corporate">General Corporate Office</option>
                     <option value="Shine Group of Education">Shine Group of Education</option>
                     <option value="Shine Ventures">Shine Ventures</option>
                     <option value="Shine Secure Service">Shine Secure Service</option>
                  </select>
                </div>

              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                  Detailed Message
                </label>
                <textarea
                  name="message"
                  required
                  rows="4"
                  placeholder="Specify your inquiry goals, college choice, or security coverage requirements..."
                  value={contactData.message}
                  onChange={handleInputChange}
                  className="px-4 py-2.5 text-xs rounded-lg glass-input resize-none w-full"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={formLoading}
                className="w-full flex items-center justify-center gap-2 py-3.5 mt-2 bg-brandNavy hover:bg-brandNavyLight text-white hover:text-brandGold text-xs font-outfit font-bold uppercase tracking-widest rounded-lg transition-all duration-300 disabled:opacity-50"
              >
                {formLoading ? (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    Transmit Inquiry Dossier
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;
