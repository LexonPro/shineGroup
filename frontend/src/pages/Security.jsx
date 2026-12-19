import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, ShieldAlert, Award, Star, UserCheck, ShieldCheck, Users, Clock, X, Send, Sparkles, CheckCircle } from 'lucide-react';
import API from '../utils/api';
import securityLogo from '../assets/security_logo.jpg';
import securityBanner from '../assets/security_banner.jpg';

const Security = () => {
  const [activeServiceForForm, setActiveServiceForForm] = useState(null);

  // Inquiry form states
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    duration: '1 Day',
    message: '',
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');
  const closeTimerRef = useRef(null);

  const closeModal = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setActiveServiceForForm(null);
    setFormError('');
    setFormSuccess(false);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && activeServiceForForm) {
        closeModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, [activeServiceForForm]);

  const services = [
    {
      id: 1,
      title: 'Executive Bodyguards',
      category: 'VIP Protection',
      description: 'Close protection specialists trained in physical shielding, route threat scanning, and tactical emergency extraction protocols.',
      icon: <UserCheck className="w-8 h-8 text-brandNavy" />,
      features: ['24/7 Close Escort', 'Defensive Convoys', 'Discreet Communications'],
      glow: 'shadow-premium'
    },
    {
      id: 2,
      title: 'Armed Security Detail',
      category: 'Armed Detail',
      description: 'Fully licensed, heavily vetted specialists providing tactical high-risk defense for assets, VIP transits, and corporate facilities.',
      icon: <ShieldAlert className="w-8 h-8 text-brandNavy" />,
      features: ['Licensed Sidearms', 'Rapid Dispatch Teams', 'Asset Transit Audits'],
      glow: 'shadow-premium'
    },
    {
      id: 3,
      title: 'Event Operations Security',
      category: 'Event Security',
      description: 'Perimeters monitoring, crowd egress management, and strict access validation systems for high-profile summits and corporate expos.',
      icon: <Users className="w-8 h-8 text-brandNavy" />,
      features: ['Metal Detection Layout', 'Perimeter Patrol Units', 'Crowd Egress Tactics'],
      glow: 'shadow-premium'
    },
    {
      id: 4,
      title: 'Industrial & Site Shielding',
      category: 'Industrial',
      description: 'Comprehensive perimeter locks, continuous CCTV remote monitoring room operations, and static guard round patrols for massive offices.',
      icon: <Shield className="w-8 h-8 text-brandNavy" />,
      features: ['CCTV Remote Watch', 'K9 Patrol Support', 'Intrusion Alarm Vetting'],
      glow: 'shadow-premium'
    }
  ];

  const pricingPlans = [
    {
      name: 'Sentinel Daily',
      price: '$450',
      period: 'per day',
      desc: 'Ideal for short-term visits, individual VIP escorts, or one-day events.',
      features: [
        '1 Certified Security Specialist',
        '24/7 Dispatch Control Support',
        'Real-time GPS Tracking Feed',
        'Basic threat matrix assessment'
      ],
      glow: 'border-gray-200 hover:border-brandGold'
    },
    {
      name: 'Vanguard Weekly',
      price: '$2,800',
      period: 'per week',
      desc: 'Recommended for corporate visits, weekly expos, or high-profile transits.',
      features: [
        '1 Bodyguard + 1 Armed Specialist',
        '1 Armed Supervisor Escort Vehicle',
        'Advanced threat matrix analysis',
        'Emergency response rapid backup'
      ],
      glow: 'border-brandGold shadow-gold-glow hover:border-brandGoldLight'
    },
    {
      name: 'Citadel Custom',
      price: 'Quote',
      period: 'Enterprise',
      desc: 'Complete industrial shielding or long term custom tactical team setups.',
      features: [
        'Custom Armed/Unarmed configurations',
        'K-9 security & drone perimeters',
        'Integrated CCTV control setups',
        'Full operational liability audits'
      ],
      glow: 'border-gray-200 hover:border-brandGold'
    }
  ];

  const testimonials = [
    {
      quote: "Shine Security handled the egress perimeter for our tech summit flawlessly. Complete order, elite posture, and highly professional.",
      author: "Marcus Vance",
      role: "Operations Chief, Cyberdyne Expo"
    },
    {
      quote: "The close protection team was incredibly discreet, highly alert, and provided exemplary support during my bi-weekly transits.",
      author: "Helena Rostova",
      role: "Global Director, Nexus VC"
    }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError('');

    try {
      const selectedService = activeServiceForForm ? activeServiceForForm.title : 'General Security Audit';
      const payload = {
        ...formData,
        serviceType: selectedService,
        requirement: selectedService,
      };

      const res = await API.post('/inquiries/security', payload);
      if (res.data?.success) {
        setFormSuccess(true);
        setFormData({ name: '', phone: '', email: '', location: '', duration: '1 Day', message: '' });
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
        closeTimerRef.current = setTimeout(() => {
          setActiveServiceForForm(null);
          setFormSuccess(false);
        }, 2200);
      } else {
        setFormError('Failed to submit inquiry. Please try again.');
      }
    } catch (err) {
      setFormError(
        err.response?.data?.message || 'Unable to submit your inquiry right now. Please try again or contact us on WhatsApp.'
      );
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="relative w-full px-6 pt-28 pb-16 max-w-7xl mx-auto bg-offWhite min-h-screen text-charcoal">
      
      {/* 1. SECTOR HEADER */}
      <div className="flex flex-col items-center gap-4 text-center mb-16 mt-6">
        {/* Professional Logo Badge */}
        <div className="p-1 bg-white rounded-full shadow-[0_8px_30px_rgba(15,26,60,0.15)] border border-brandGold/20 mb-2 transform hover:scale-105 transition-all duration-300 w-24 h-24 overflow-hidden flex items-center justify-center">
          <img 
            src={securityLogo} 
            alt="Shine Secure Security Service Official Logo" 
            className="w-full h-full object-cover rounded-full"
          />
        </div>

        <span className="font-outfit text-xs font-bold text-brandGold tracking-widest uppercase">
          Tactical Operations Command
        </span>
        <h1 className="text-3xl sm:text-5xl font-outfit font-black tracking-tight text-brandNavy">
          Shine Secure Security Services
        </h1>
        <p className="text-gray-500 text-sm sm:text-base max-w-xl leading-relaxed mt-2 font-light">
          Bouncers & Gunner Supply. Trained & disciplined professionals for VIP Protection, Events, Clubs, and High-Value Asset Security with 24/7 Deployment.
        </p>

        {/* Corporate Badges row */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-4 text-[10px] font-outfit font-bold text-gray-500">
          <span className="px-3 py-1 bg-brandNavy/5 text-brandNavy border border-brandNavy/15 rounded-md">Reg No: P-SEC-921-2026</span>
          <span className="px-3 py-1 bg-brandNavy/5 text-brandNavy border border-brandNavy/15 rounded-md">Professional Security Solutions | India</span>
          <span className="px-3 py-1 bg-[#25D366]/10 text-emerald-700 border border-[#25D366]/20 rounded-md">Trusted. Reliable. Secure.</span>
        </div>

        {/* Complete Official Banner */}
        <div className="w-full max-w-4xl rounded-xl overflow-hidden shadow-2xl border border-brandGold/20 mt-8 mb-2 relative group bg-[#0C1226]">
          <img 
            src={securityBanner} 
            alt="Shine Secure Security Services Official Banner" 
            className="w-full h-auto object-cover object-center transform group-hover:scale-[1.008] transition-transform duration-500"
          />
        </div>

        <div className="w-12 h-[2px] bg-brandGold mt-6"></div>
      </div>

      {/* 2. LICENSURE & LEGAL CERTIFICATE STRIP */}
      <div className="mb-16 bg-white p-5 rounded-xl border border-gray-100 shadow-premium flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
        <div className="flex items-center gap-3">
          <Award className="w-8 h-8 text-brandGold shrink-0 p-1.5 rounded-full bg-brandGold/10 border border-brandGold/20" />
          <div className="flex flex-col">
            <span className="font-outfit text-xs font-bold text-brandNavy uppercase tracking-wider">
              Legal Defense Licensure Active
            </span>
            <span className="text-[10px] text-gray-400 font-mono">Agency ID: P-SEC-921-2026 | ISO 9001 Registered</span>
          </div>
        </div>
        <div className="text-xs text-gray-500 font-light text-center sm:text-right">
          Licensed to deploy armed details, close protection VIP convoys, and industrial facility surveillance.
        </div>
      </div>

      {/* 3. CORE SERVICES SHOWCASE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
        {services.map((srv) => (
          <div
            key={srv.id}
            className="bg-white rounded-xl p-6 sm:p-8 border border-gray-100 flex flex-col gap-6 shadow-premium hover:shadow-premium-hover transition-all duration-300 group relative text-left"
          >
            <div className="absolute top-0 left-0 w-full h-[3px] bg-brandGold rounded-t-xl opacity-0 group-hover:opacity-100 transition duration-300"></div>

            <div className="flex justify-between items-start gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-outfit font-bold text-brandGold uppercase tracking-wider bg-brandGold/10 border border-brandGold/20 px-2.5 py-0.5 rounded w-fit">
                  {srv.category}
                </span>
                <h3 className="font-outfit font-bold text-lg text-brandNavy mt-1 group-hover:text-brandGold transition duration-300">
                  {srv.title}
                </h3>
              </div>
              <div className="p-3 rounded-lg bg-gray-50 border border-gray-100 text-brandNavy shrink-0 group-hover:bg-brandNavy group-hover:text-white transition duration-300">
                {srv.icon}
              </div>
            </div>

            <p className="text-gray-500 text-xs leading-relaxed border-b border-gray-100 pb-4 font-light">
              {srv.description}
            </p>

            <div className="flex flex-col gap-2">
              <span className="font-outfit text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                Tactical Parameters
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {srv.features.map((feat, i) => (
                  <li key={i} className="text-[10px] text-gray-600 flex items-center gap-1.5 bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-md font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-brandGold shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4 mt-2">
              <button
                onClick={() => {
                  setFormError('');
                  setFormSuccess(false);
                  setActiveServiceForForm(srv);
                }}
                className="flex-1 py-2.5 bg-brandNavy hover:bg-brandNavyLight text-white hover:text-brandGold text-xs font-outfit font-bold uppercase tracking-widest rounded-lg transition duration-300"
              >
                Inquire Service
              </button>
              <a
                href="https://wa.me/918887192782?text=Hello%20Shine%20Secure%20Service%2C%20I%20need%20security%20coverage."
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg border border-gray-200 text-emerald-600 hover:border-brandGold hover:text-brandGold transition duration-300 text-xs font-outfit font-bold tracking-widest uppercase flex items-center justify-center gap-1.5"
              >
                Emergency WA
              </a>
            </div>

          </div>
        ))}
      </div>

      {/* 4. PRICING PLANS */}
      <div className="flex flex-col items-center gap-2 text-center mb-16">
        <span className="font-outfit text-xs font-bold text-brandGold tracking-widest uppercase">
          Cost Models
        </span>
        <h2 className="text-2xl sm:text-3xl font-outfit font-bold tracking-tight text-brandNavy">
          Standard Pricing Matrix
        </h2>
        <div className="w-12 h-[2px] bg-brandGold mt-3"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {pricingPlans.map((plan, i) => (
          <div
            key={i}
            className={`bg-white p-8 rounded-xl border flex flex-col gap-6 justify-between shadow-premium hover:shadow-premium-hover transition-all duration-300 group ${plan.glow}`}
          >
            <div className="flex flex-col gap-4 text-left">
              <div className="flex flex-col gap-1.5">
                <h3 className="font-outfit font-bold text-base text-brandNavy uppercase tracking-wide group-hover:text-brandGold transition duration-300">{plan.name}</h3>
                <p className="text-gray-500 text-xs leading-relaxed font-light">{plan.desc}</p>
              </div>

              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-3xl font-black font-outfit text-brandNavy">{plan.price}</span>
                <span className="text-xs text-gray-400 font-medium font-outfit">/ {plan.period}</span>
              </div>

              <hr className="border-gray-200 my-2" />

              <ul className="flex flex-col gap-3 text-xs text-gray-500">
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="font-light">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => {
                setFormError('');
                setFormSuccess(false);
                setActiveServiceForForm({ title: `${plan.name} (${plan.price})` });
              }}
              className="w-full py-3 border border-gray-200 hover:border-brandGold text-brandNavy hover:text-brandGold text-xs font-outfit font-bold uppercase tracking-widest rounded-lg transition duration-300"
            >
              Order Configuration
            </button>

          </div>
        ))}
      </div>

      {/* 5. TACTICAL TRAINING AND COMPLIANCE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24 bg-white p-8 sm:p-12 rounded-xl border border-gray-100 shadow-premium text-left">
        <div className="flex flex-col gap-5">
          <span className="font-outfit text-xs font-bold text-brandGold uppercase tracking-wider flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-brandGold shrink-0" /> Tactical Preparedness
          </span>
          <h3 className="font-outfit font-bold text-xl text-brandNavy">Tactical Training Vetting</h3>
          <p className="text-gray-500 text-xs leading-relaxed font-light">
            Every Shine Group security officer undergoes continuous and rigorous tactical vetting. Our comprehensive operational syllabus incorporates:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-600 font-medium">
            <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-brandGold shrink-0" /> Close Combatives Vetting</li>
            <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-brandGold shrink-0" /> Tactical Convoy Maneuvers</li>
            <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-brandGold shrink-0" /> Crowds &amp; Egress Vetting</li>
            <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-brandGold shrink-0" /> Emergency Trauma First-Aid</li>
          </ul>
        </div>
        
        <div className="flex flex-col gap-6">
          <span className="font-outfit text-xs font-bold text-brandGold uppercase tracking-wider flex items-center gap-1.5">
            <Star className="w-4 h-4 text-brandGold shrink-0 animate-pulse" /> Operational Reputation
          </span>
          {testimonials.map((test, i) => (
            <div key={i} className="flex flex-col gap-1 border-l-4 border-brandGold/40 pl-4 py-1.5">
              <p className="text-gray-500 text-xs italic font-light">"{test.quote}"</p>
              <span className="font-outfit text-[11px] font-bold text-brandNavy mt-2">{test.author} — <span className="text-brandGold">{test.role}</span></span>
            </div>
          ))}
        </div>
      </div>

      {/* SECURITY INTAKE FORM MODAL OVERLAY */}
      <AnimatePresence>
        {activeServiceForForm && (
          <div role="dialog" aria-modal="true" aria-labelledby="security-modal-title" className="fixed inset-0 z-50 flex items-center justify-center p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="absolute inset-0 bg-brandNavyDark/80 backdrop-blur-md"
            ></motion.div>

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-white text-charcoal border border-gray-100 p-8 rounded-xl shadow-2xl z-10"
            >
              {/* Gold Top Line Accent */}
              <div className="absolute top-0 left-0 w-full h-[4px] bg-brandGold"></div>

              {/* Close Button */}
              <button
                onClick={closeModal}
                aria-label="Close modal"
                className="absolute top-4 right-4 text-gray-400 hover:text-brandGold transition duration-300"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Form Headers */}
              <div className="flex flex-col gap-1 mb-6 text-left">
                <span className="flex items-center gap-1.5 font-outfit text-[10px] font-bold text-brandGold uppercase tracking-widest">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" /> Security Command Secretariat
                </span>
                <h3 id="security-modal-title" className="font-outfit font-bold text-xl text-brandNavy uppercase mt-1">
                  Defense Booking File
                </h3>
                <p className="text-gray-500 text-xs font-light">
                  Coverage Selected: <span className="text-brandNavy font-semibold">{activeServiceForForm.title}</span>
                </p>
              </div>

              {/* Status Alert */}
              {formError && (
                <div className="p-3 mb-4 rounded-lg border border-red-500/20 bg-red-50 text-red-700 text-xs">
                  {formError}
                </div>
              )}

              {formSuccess ? (
                <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
                  <CheckCircle className="w-16 h-16 text-emerald-600 bg-emerald-50 rounded-full p-1" />
                  <h4 className="font-outfit font-bold text-brandNavy text-base tracking-wider">
                    TRANSMISSION SUCCESSFUL
                  </h4>
                  <p className="text-gray-500 text-xs max-w-xs font-light">
                    Your inquiry has been stored securely in our system. A security coordinator will contact you shortly to align assets.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="flex flex-col gap-4 text-left">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      Client Entity Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      minLength={2}
                      maxLength={100}
                      placeholder="e.g. Wayne Enterprises"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded-lg glass-input"
                    />
                  </div>

                  {/* Contact Phone */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      Contact Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      maxLength={25}
                      placeholder="e.g. +91 8887192782"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded-lg glass-input"
                    />
                  </div>

                  {/* Email (optional) */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      name="email"
                      maxLength={254}
                      placeholder="e.g. ops@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded-lg glass-input"
                    />
                  </div>

                  {/* Location */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      Deployment Location / City
                    </label>
                    <input
                      type="text"
                      name="location"
                      required
                      minLength={2}
                      maxLength={150}
                      placeholder="e.g. New Delhi"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded-lg glass-input"
                    />
                  </div>

                  {/* Duration */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      Duration of Operations
                    </label>
                    <select
                      name="duration"
                      value={formData.duration}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded-lg glass-input font-outfit text-gray-600 bg-white"
                    >
                      <option value="1 Day">1 Day Detail</option>
                      <option value="1 Week">1 Week Detail</option>
                      <option value="1 Month">1 Month Guard Contract</option>
                      <option value="Indefinite">Long Term Operations</option>
                    </select>
                  </div>

                  {/* Operational Requirements */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      Operational Objectives
                    </label>
                    <textarea
                      name="message"
                      required
                      minLength={5}
                      maxLength={2000}
                      rows="2"
                      placeholder="Detail physical assets, perimeter parameters, potential threat profiles..."
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded-lg glass-input resize-none"
                    ></textarea>
                  </div>

                  {/* Submit buttons */}
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="w-full flex items-center justify-center gap-2 py-3 mt-2 bg-brandNavy hover:bg-brandNavyLight text-white hover:text-brandGold text-xs font-outfit font-bold uppercase tracking-widest rounded-lg transition-all duration-300 disabled:opacity-50"
                  >
                    {formLoading ? (
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        Log Tactical Detail
                      </>
                    )}
                  </button>
                </form>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Security;
