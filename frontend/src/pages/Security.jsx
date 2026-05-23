import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, ShieldAlert, Award, Star, UserCheck, ShieldCheck, Users, Clock, MapPin, X, Send, Sparkles, CheckCircle } from 'lucide-react';
import API from '../utils/api';

const Security = () => {
  const [selectedService, setSelectedService] = useState('All');
  const [activeServiceForForm, setActiveServiceForForm] = useState(null);

  // Inquiry form states
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    duration: '1 Day',
    message: '',
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  const services = [
    {
      id: 1,
      title: 'Executive Bodyguards',
      category: 'VIP Protection',
      description: 'Close protection specialists trained in physical shielding, route threat scanning, and emergency extraction protocols.',
      icon: <UserCheck className="w-8 h-8 text-neonPurple" />,
      features: ['24/7 Close Escort', 'Defensive Driver Teams', 'Discreet Communications'],
      glow: 'shadow-neon-purple'
    },
    {
      id: 2,
      title: 'Armed Security Detail',
      category: 'Armed Detail',
      description: 'Fully licensed, heavily trained gunmen providing tactical high-risk defense for assets, VIP transits, and bank vaults.',
      icon: <ShieldAlert className="w-8 h-8 text-neonPink" />,
      features: ['Licensed Sidearms', 'Rapid Dispatch Backup', 'Asset Transit Audits'],
      glow: 'shadow-neon-purple'
    },
    {
      id: 3,
      title: 'Event Operations Security',
      category: 'Event Security',
      description: 'Perimeters monitoring and access validation systems for concerts, international expos, and large corporate events.',
      icon: <Users className="w-8 h-8 text-neonCyan" />,
      features: ['Metal Detection Systems', 'Perimeter Patrol Units', 'Egress Crowd Tactics'],
      glow: 'shadow-neon-cyan'
    },
    {
      id: 4,
      title: 'Industrial & Site Shielding',
      category: 'Industrial',
      description: 'Perimeter locks, CCTV scanning rooms supervision, and regular guard round patrols for massive warehouses or offices.',
      icon: <Shield className="w-8 h-8 text-neonGreen" />,
      features: ['CCTV Remote Watch', 'K9 Patrol Support', 'Intrusion Alarm Auditing'],
      glow: 'shadow-neon-green'
    }
  ];

  const pricingPlans = [
    {
      name: 'Sentinel Daily',
      price: '$450',
      period: 'per day',
      desc: 'Ideal for short-term events or individual daily VIP escorts.',
      features: [
        '1 Certified Security Specialist',
        '24/7 Dispatch Control Room Access',
        'Real-time GPS Tracking Feed',
        'Basic threat matrix assessment'
      ],
      glow: 'border-glassBorder hover:border-neonCyan'
    },
    {
      name: 'Vanguard Weekly',
      price: '$2,800',
      period: 'per week',
      desc: 'Recommended for corporate visits, weekly expos, or high-profile transits.',
      features: [
        '1 Bodyguard + 1 Armed Tactical Officer',
        '1 Armed Supervisor Escort Vehicle',
        'Advanced threat matrix analysis',
        'Emergency response rapid backup'
      ],
      glow: 'border-neonPurple/50 shadow-neon-purple hover:border-neonPurple'
    },
    {
      name: 'Citadel Custom',
      price: 'Quote',
      period: 'Enterprise',
      desc: 'Complete industrial shielding or long term custom team configurations.',
      features: [
        'Custom count of Armed/Unarmed teams',
        'K-9 security & Drone perimeters',
        'Integrated CCTV control installations',
        'Full operational liability audits'
      ],
      glow: 'border-glassBorder hover:border-neonGreen'
    }
  ];

  const testimonials = [
    {
      quote: "Shine Security handled the egress perimeter for our tech summit flawlessly. Zero breaches, complete order, highly professional posture.",
      author: "Marcus Vance",
      role: "Operations Chief, Cyberdyne Expo"
    },
    {
      quote: "The executive escort team was incredibly discreet, highly alert, and provided exemplary close protection during my bi-weekly transits.",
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
      const payload = {
        ...formData,
        serviceType: activeServiceForForm ? activeServiceForForm.title : 'General Security Audit',
      };

      const res = await API.post('/inquiries/security', payload);
      if (res.data.success) {
        setFormSuccess(true);
        setFormData({ name: '', phone: '', location: '', duration: '1 Day', message: '' });
        setTimeout(() => {
          setActiveServiceForForm(null);
          setFormSuccess(false);
        }, 2200);
      }
    } catch (err) {
      console.error(err);
      setFormError(err.response?.data?.message || 'Connection failed. Please try again.');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="relative w-full px-6 py-12 max-w-7xl mx-auto">
      {/* Sci-Fi Grid lines */}
      <div className="absolute inset-0 cyber-grid -z-20 pointer-events-none opacity-20"></div>

      {/* 1. SECTOR HEADER */}
      <div className="flex flex-col items-center gap-3 text-center mb-16">
        <span className="font-orbitron text-xs text-neonPurple tracking-widest uppercase text-glow-purple">
          Tactical Operations command
        </span>
        <h1 className="text-3xl sm:text-5xl font-orbitron font-extrabold uppercase tracking-wide text-white">
          SHINE SECURITY
        </h1>
        <p className="text-gray-400 text-xs sm:text-sm max-w-xl leading-relaxed">
          Premium physical defense forces. Review certified gunman, VIP escorts, pricing matrices, and submit immediate emergency intake files below.
        </p>
        <div className="w-24 h-[2px] bg-neonPurple mt-2"></div>
      </div>

      {/* 2. LICENSURE & LEGAL CERTIFICATE STRIP */}
      <div className="mb-16 glass-card p-4 rounded border border-neonPurple/25 bg-neonPurple/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Award className="w-8 h-8 text-neonPurple shrink-0 shadow-neon-purple p-1.5 rounded bg-white/5" />
          <div className="flex flex-col">
            <span className="font-orbitron text-[10px] text-neonPurple font-bold uppercase tracking-wider">
              Legal Defense Licensure Valid
            </span>
            <span className="text-[10px] text-gray-500 font-mono">Agency ID: P-SEC-921-2026 | ISO 9001 Audited</span>
          </div>
        </div>
        <div className="text-xs text-gray-400 text-center sm:text-right">
          Licensed to deploy armed gunman, VIP convoys, and industrial assets monitoring.
        </div>
      </div>

      {/* 3. CORE SERVICES SHOWCASE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
        {services.map((srv) => (
          <div
            key={srv.id}
            className="glass-card rounded-lg p-6 sm:p-8 border border-glassBorder flex flex-col gap-6"
          >
            <div className="flex justify-between items-start gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="text-[8px] font-orbitron font-semibold text-neonPurple uppercase tracking-widest bg-neonPurple/5 border border-neonPurple/20 px-2.5 py-0.5 rounded w-fit">
                  {srv.category}
                </span>
                <h3 className="font-orbitron font-bold text-lg text-white">
                  {srv.title}
                </h3>
              </div>
              <div className={`p-3 rounded bg-white/5 border border-white/5 shrink-0 ${srv.glow}`}>
                {srv.icon}
              </div>
            </div>

            <p className="text-gray-400 text-xs leading-relaxed border-b border-glassBorder pb-4 -mt-2">
              {srv.description}
            </p>

            <div className="flex flex-col gap-2">
              <span className="font-orbitron text-[9px] text-gray-500 uppercase tracking-wider">
                Tactical Parameters
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {srv.features.map((feat, i) => (
                  <li key={i} className="text-[10px] text-gray-300 flex items-center gap-1.5 bg-white/5 border border-white/5 px-2 py-1 rounded">
                    <ShieldCheck className="w-3.5 h-3.5 text-neonPurple" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4 mt-2">
              <button
                onClick={() => setActiveServiceForForm(srv)}
                className="flex-1 py-2.5 bg-gradient-to-r from-neonPurple to-pink-600 hover:scale-[1.02] text-white text-xs font-orbitron uppercase font-bold tracking-widest rounded futuristic-btn shadow-neon-purple"
              >
                Inquire Service
              </button>
              <a
                href="https://wa.me/919876543210?text=Hello%20Shine%20Security%20Service%2C%20I%20need%20security%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded border border-glassBorder text-red-400 hover:text-white hover:bg-red-950/20 hover:border-red-500 transition duration-300 text-xs font-orbitron font-bold tracking-wider flex items-center justify-center gap-1.5"
              >
                Emergency WA
              </a>
            </div>

          </div>
        ))}
      </div>

      {/* 4. PRICING PLANS */}
      <div className="flex flex-col items-center gap-3 text-center mb-16">
        <span className="font-orbitron text-xs text-neonPink tracking-widest uppercase text-glow-purple">
          Cost Models
        </span>
        <h2 className="text-2xl sm:text-3xl font-orbitron font-extrabold uppercase tracking-wide text-white">
          STANDARD PRICING MATRIX
        </h2>
        <div className="w-16 h-[1.5px] bg-neonPink mt-1"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {pricingPlans.map((plan, i) => (
          <div
            key={i}
            className={`glass-card p-8 rounded-lg border flex flex-col gap-6 justify-between ${plan.glow}`}
          >
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="font-orbitron font-extrabold text-sm text-white uppercase">{plan.name}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{plan.desc}</p>
              </div>

              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-3xl font-black font-orbitron text-white">{plan.price}</span>
                <span className="text-xs text-gray-500 font-orbitron">/ {plan.period}</span>
              </div>

              <hr className="border-glassBorder my-2" />

              <ul className="flex flex-col gap-3 text-xs text-gray-400">
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-neonGreen shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => setActiveServiceForForm({ title: `${plan.name} (${plan.price})` })}
              className="w-full py-3 bg-white/5 border border-glassBorder hover:border-neonPurple hover:bg-neonPurple/10 text-white font-orbitron text-xs tracking-wider uppercase font-semibold rounded transitionduration-300"
            >
              Order Configuration
            </button>

          </div>
        ))}
      </div>

      {/* 5. TACTICAL TRAINING AND COMPLIANCE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24 bg-darkCanvas/40 p-8 rounded-lg border border-glassBorder">
        <div className="flex flex-col gap-5">
          <span className="font-orbitron text-[10px] text-neonPurple uppercase tracking-widest text-glow-purple flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> Operational Quality
          </span>
          <h3 className="font-orbitron font-bold text-lg text-white">TACTICAL TRAINING CRITERIA</h3>
          <p className="text-gray-400 text-xs leading-relaxed">
            Every Shine Group security officer undergoes continuous tactical vetting. Our syllabus incorporates:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-300">
            <li className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-neonPurple" /> Hand-to-Hand Combatives</li>
            <li className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-neonPurple" /> Defensive Convoys Driving</li>
            <li className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-neonPurple" /> Crowd Management & Metal Scans</li>
            <li className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-neonPurple" /> Emergency Egress First-Aid</li>
          </ul>
        </div>
        <div className="flex flex-col gap-6">
          <span className="font-orbitron text-[10px] text-neonCyan uppercase tracking-widest text-glow-cyan flex items-center gap-1.5">
            <Star className="w-4 h-4" /> Operational Reputation
          </span>
          {testimonials.map((test, i) => (
            <div key={i} className="flex flex-col gap-1 border-l-2 border-neonCyan/40 pl-4 py-1">
              <p className="text-gray-400 text-xs italic">"{test.quote}"</p>
              <span className="font-orbitron text-[10px] text-white mt-1">{test.author} — <span className="text-neonCyan">{test.role}</span></span>
            </div>
          ))}
        </div>
      </div>

      {/* SECURITY INTAKE FORM MODAL OVERLAY */}
      <AnimatePresence>
        {activeServiceForForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveServiceForForm(null)}
              className="absolute inset-0 bg-darkCanvas/80 backdrop-blur-md"
            ></motion.div>

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="relative w-full max-w-md glass-card border border-glassBorder p-8 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-10 overflow-hidden"
            >
              {/* Glow Accent */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-neonPurple to-pink-600"></div>

              {/* Close Button */}
              <button
                onClick={() => setActiveServiceForForm(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white transition duration-300"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Form Headers */}
              <div className="flex flex-col gap-2 mb-6">
                <span className="flex items-center gap-1.5 font-orbitron text-[9px] text-neonPurple uppercase tracking-widest text-glow-purple">
                  <Sparkles className="w-3 h-3 animate-spin-slow" /> Security Operations
                </span>
                <h3 className="font-orbitron font-extrabold text-md text-white uppercase">
                  DEFENSE BOOKING DOSSIER
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Service Selection: <span className="text-white font-semibold">{activeServiceForForm.title}</span>
                </p>
              </div>

              {/* Alert Feedbacks */}
              {formError && (
                <div className="p-3 mb-4 rounded border border-red-500/30 bg-red-950/20 text-red-400 text-xs">
                  {formError}
                </div>
              )}

              {formSuccess ? (
                <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
                  <CheckCircle className="w-16 h-16 text-neonGreen shadow-neon-green rounded-full bg-neonGreen/10 p-1 animate-pulse" />
                  <h4 className="font-orbitron font-bold text-white text-md tracking-wider">
                    TRANSMISSION SUCCESSFUL
                  </h4>
                  <p className="text-gray-400 text-xs max-w-xs">
                    Your tactical inquiry has been logged securely in our MongoDB database. An operations officer will contact you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-orbitron text-[10px] text-gray-400 uppercase tracking-widest">
                      Your Name / Entity
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Wayne Enterprises"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded glass-input"
                    />
                  </div>

                  {/* Contact Number */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-orbitron text-[10px] text-gray-400 uppercase tracking-widest">
                      Contact Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. +1 555-0199"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded glass-input"
                    />
                  </div>

                  {/* Location */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-orbitron text-[10px] text-gray-400 uppercase tracking-widest">
                      Deployment Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      required
                      placeholder="e.g. Gotham City"
                      value={formData.location}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded glass-input"
                    />
                  </div>

                  {/* Duration */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-orbitron text-[10px] text-gray-400 uppercase tracking-widest">
                      Tactical Duration
                    </label>
                    <select
                      name="duration"
                      value={formData.duration}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded glass-input font-orbitron text-gray-300"
                    >
                      <option value="1 Day">1 Day Detail</option>
                      <option value="1 Week">1 Week Detail</option>
                      <option value="1 Month">1 Month Guard contract</option>
                      <option value="Indefinite">Long Term Operations</option>
                    </select>
                  </div>

                  {/* Personal message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-orbitron text-[10px] text-gray-400 uppercase tracking-widest">
                      Operational Requirements
                    </label>
                    <textarea
                      name="message"
                      required
                      rows="3"
                      placeholder="Detail perimeter size, potential threat profiles, or vip schedule constraints..."
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded glass-input resize-none"
                    ></textarea>
                  </div>

                  {/* Submit buttons */}
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="w-full flex items-center justify-center gap-2 py-3 mt-2 bg-gradient-to-r from-neonPurple to-pink-600 hover:scale-[1.02] text-white text-xs font-orbitron uppercase tracking-wider font-semibold rounded futuristic-btn shadow-neon-purple"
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
