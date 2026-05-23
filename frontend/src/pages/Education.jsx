import React, { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, BookOpen, CircleDollarSign, GraduationCap, X, Send, Sparkles, CheckCircle } from 'lucide-react';
import API from '../utils/api';

const Education = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('All');
  const [maxFee, setMaxFee] = useState(15000); // Max fee slider
  const [activeCollegeForForm, setActiveCollegeForForm] = useState(null); // Triggers overlay
  
  // Intake Form states
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  // Sample seed colleges (Futuristic Elite Institutions)
  const colleges = [
    {
      id: 1,
      name: 'Shine Futuristic Institute of Technology',
      location: 'Silicon Valley Campus, CA',
      courses: ['B.Tech Artificial Intelligence', 'M.Tech Quantum Computing', 'B.Tech Robotics'],
      courseType: 'Engineering',
      feeStructure: 12000, // per year
      placementDetails: '98.4% Placement (Top recruiters: NVIDIA, Google, Tesla. Avg package: $145K)',
      admissionProcess: 'Online high-tech entrance test followed by coding screening and terminal interview.',
      icon: <GraduationCap className="w-8 h-8 text-neonCyan" />,
      glow: 'shadow-neon-cyan',
      desc: 'Specialized academy centered around high-impact machine learning systems and mechanical designs.'
    },
    {
      id: 2,
      name: 'Quantum Business Academy',
      location: 'New York Financial Dome, NY',
      courses: ['MBA Executive Management', 'BBA Global Analytics', 'M.Sc Blockchain Finance'],
      courseType: 'Management',
      feeStructure: 14500,
      placementDetails: '96.2% Placement (Top recruiters: Goldman Sachs, Coinbase, JPMorgan. Avg package: $130K)',
      admissionProcess: 'Academic transcripts screening, professional statement evaluation, and case analysis interview.',
      icon: <GraduationCap className="w-8 h-8 text-neonPurple" />,
      glow: 'shadow-neon-purple',
      desc: 'Forming elite corporate managers who command global decentralized finance grids.'
    },
    {
      id: 3,
      name: 'Advanced Cyber Defense School',
      location: 'Washington Defense Annex, DC',
      courses: ['B.Sc Cybersecurity Systems', 'M.Sc Cryptography Operations'],
      courseType: 'Cyber Security',
      feeStructure: 9500,
      placementDetails: '100% Placement (Top recruiters: NSA, CrowdStrike, Lockheed Martin. Avg package: $160K)',
      admissionProcess: 'Clearance background screening and intensive virtual cyber capture-the-flag intake challenge.',
      icon: <GraduationCap className="w-8 h-8 text-neonGreen" />,
      glow: 'shadow-neon-green',
      desc: 'Training military and enterprise grade cybersecurity warfare operatives.'
    },
    {
      id: 4,
      name: 'Stellar Aerospace Research Center',
      location: 'Houston Orbital Campus, TX',
      courses: ['B.Eng Aerospace Propulsion', 'M.Eng Orbital Engineering'],
      courseType: 'Aerospace',
      feeStructure: 11000,
      placementDetails: '94.8% Placement (Top recruiters: SpaceX, NASA, Blue Origin. Avg package: $138K)',
      admissionProcess: 'STEM merit review, physics aptitude assessment, and project thesis evaluation.',
      icon: <GraduationCap className="w-8 h-8 text-neonPink" />,
      glow: 'shadow-neon-purple',
      desc: 'Incubating deep-space propulsion scientists and spaceship design pioneers.'
    }
  ];

  // Handle Form changes
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit Admission inquiry form
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError('');

    try {
      const payload = {
        ...formData,
        interestedCollege: activeCollegeForForm.name,
      };

      const res = await API.post('/inquiries/education', payload);
      if (res.data.success) {
        setFormSuccess(true);
        setFormData({ name: '', phone: '', email: '', message: '' });
        // Close modal after brief interval
        setTimeout(() => {
          setActiveCollegeForForm(null);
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

  // Filter and Search logic
  const filteredColleges = colleges.filter((col) => {
    const matchesSearch =
      col.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      col.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCourse = selectedCourse === 'All' || col.courseType === selectedCourse;
    const matchesFees = col.feeStructure <= maxFee;

    return matchesSearch && matchesCourse && matchesFees;
  });

  return (
    <div className="relative w-full px-6 py-12 max-w-7xl mx-auto">
      {/* Sci-Fi Grid lines */}
      <div className="absolute inset-0 cyber-grid -z-20 pointer-events-none opacity-20"></div>

      {/* Header Info */}
      <div className="flex flex-col items-center gap-3 text-center mb-16">
        <span className="font-orbitron text-xs text-neonCyan tracking-widest uppercase text-glow-cyan">
          Academic Directorate
        </span>
        <h1 className="text-3xl sm:text-5xl font-orbitron font-extrabold uppercase tracking-wide text-white">
          SHINE EDUCATION
        </h1>
        <p className="text-gray-400 text-xs sm:text-sm max-w-xl leading-relaxed">
          Unlock supreme educational horizons. Browse verified, highly advanced universities specializing in technology, management, aerospace, and defense.
        </p>
        <div className="w-24 h-[2px] bg-neonCyan mt-2"></div>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="glass-card rounded-lg p-6 mb-12 border border-glassBorder grid grid-cols-1 lg:grid-cols-4 gap-6 items-end">
        {/* Search Input */}
        <div className="flex flex-col gap-2">
          <label className="font-orbitron text-[10px] text-gray-400 uppercase tracking-widest">
            Search Academy
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by name or city..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded glass-input border border-glassBorder"
            />
          </div>
        </div>

        {/* Division Selector */}
        <div className="flex flex-col gap-2">
          <label className="font-orbitron text-[10px] text-gray-400 uppercase tracking-widest">
            Category
          </label>
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded glass-input border border-glassBorder font-orbitron text-gray-300"
          >
            <option value="All">All Categories</option>
            <option value="Engineering">Engineering</option>
            <option value="Management">Management</option>
            <option value="Cyber Security">Cyber Security</option>
            <option value="Aerospace">Aerospace</option>
          </select>
        </div>

        {/* Fee Budget Slider */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between font-orbitron text-[10px] text-gray-400 uppercase tracking-widest">
            <span>Budget Ceiling</span>
            <span className="text-neonCyan">${maxFee}/yr</span>
          </div>
          <input
            type="range"
            min="9000"
            max="16000"
            step="500"
            value={maxFee}
            onChange={(e) => setMaxFee(Number(e.target.value))}
            className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-neonCyan"
          />
        </div>

        {/* Dynamic WhatsApp Pre-filled link */}
        <a
          href="https://wa.me/919876543210?text=Hello%20Shine%20Education%2C%20I%20want%20admission%20details."
          target="_blank"
          rel="noopener noreferrer"
          className="w-full text-center py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-orbitron uppercase font-bold tracking-wider rounded transition-all duration-300 shadow-[0_4px_15px_rgba(16,185,129,0.3)]"
        >
          Direct Whatsapp Chat
        </a>
      </div>

      {/* COLLEGE CARDS DIRECTORY */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <AnimatePresence>
          {filteredColleges.map((college) => (
            <motion.div
              key={college.id}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-lg border border-glassBorder p-6 sm:p-8 flex flex-col gap-6"
            >
              {/* Header Info */}
              <div className="flex justify-between items-start gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[9px] font-orbitron font-semibold text-neonCyan uppercase tracking-widest px-2.5 py-0.5 rounded bg-neonCyan/5 border border-neonCyan/20 w-fit">
                    {college.courseType}
                  </span>
                  <h3 className="font-orbitron font-bold text-md sm:text-lg text-white group-hover:text-glow-cyan leading-snug">
                    {college.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <MapPin className="w-3.5 h-3.5 text-neonCyan shrink-0" />
                    <span>{college.location}</span>
                  </div>
                </div>
                <div className={`p-3 rounded bg-white/5 border border-white/5 shrink-0 ${college.glow}`}>
                  {college.icon}
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-xs leading-relaxed border-b border-glassBorder pb-4 -mt-2">
                {college.desc}
              </p>

              {/* Courses Grid */}
              <div className="flex flex-col gap-2">
                <span className="font-orbitron text-[10px] text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-neonCyan" /> Courses Offered
                </span>
                <div className="flex flex-wrap gap-2">
                  {college.courses.map((course, i) => (
                    <span key={i} className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded text-gray-300">
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Financial and Career Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-glassBorder pt-4">
                <div className="flex flex-col gap-1">
                  <span className="font-orbitron text-[9px] text-gray-500 uppercase tracking-wider flex items-center gap-1">
                    <CircleDollarSign className="w-3 h-3 text-neonGreen" /> Base Tuition Fee
                  </span>
                  <span className="text-xs font-semibold text-neonGreen font-orbitron">${college.feeStructure.toLocaleString()}/yr</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-orbitron text-[9px] text-gray-500 uppercase tracking-wider flex items-center gap-1">
                    <GraduationCap className="w-3 h-3 text-neonPurple" /> Career Placements
                  </span>
                  <span className="text-[11px] text-gray-300 leading-snug font-medium">{college.placementDetails}</span>
                </div>
              </div>

              {/* Admission & Apply buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-2">
                <button
                  onClick={() => setActiveCollegeForForm(college)}
                  className="flex-1 text-center py-2.5 bg-gradient-to-r from-neonCyan to-blue-600 hover:scale-[1.02] text-white text-xs font-orbitron uppercase tracking-wider font-semibold rounded futuristic-btn shadow-neon-cyan"
                >
                  Apply Now
                </button>
                <div className="sm:w-1/3 flex items-center justify-center p-[1px] bg-gradient-to-r from-gray-700 to-gray-800 rounded">
                  <a
                    href={`https://wa.me/919876543210?text=Hello%20Shine%20Education%20I%20want%20admission%20details%20for%20${encodeURIComponent(college.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-full text-center py-2.5 bg-darkCanvas text-gray-400 hover:text-white hover:bg-transparent text-[10px] font-orbitron uppercase tracking-wider rounded transition-colors"
                  >
                    Ask Info
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* INTAKE FORM MODAL OVERLAY */}
      <AnimatePresence>
        {activeCollegeForForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCollegeForForm(null)}
              className="absolute inset-0 bg-darkCanvas/80 backdrop-blur-md"
            ></motion.div>

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="relative w-full max-w-lg glass-card border border-glassBorder p-8 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-10 overflow-hidden"
            >
              {/* Glow Accent */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-neonCyan to-blue-600"></div>

              {/* Close Button */}
              <button
                onClick={() => setActiveCollegeForForm(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white transition duration-300"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Form Headers */}
              <div className="flex flex-col gap-2 mb-6">
                <span className="flex items-center gap-1.5 font-orbitron text-[9px] text-neonCyan uppercase tracking-widest text-glow-cyan">
                  <Sparkles className="w-3 h-3 animate-spin-slow" /> Admissions Board
                </span>
                <h3 className="font-orbitron font-extrabold text-md sm:text-lg text-white uppercase">
                  APPLICATION DOSSIER
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Apply for enrollment at: <span className="text-white font-semibold">{activeCollegeForForm.name}</span>
                </p>
              </div>

              {/* Alert Feedbacks */}
              {formError && (
                <div className="p-3 mb-4 rounded border border-red-500/30 bg-red-950/20 text-red-400 text-xs">
                  {formError}
                </div>
              )}

              {/* Form Content */}
              {formSuccess ? (
                <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
                  <CheckCircle className="w-16 h-16 text-neonGreen shadow-neon-green rounded-full bg-neonGreen/10 p-1 animate-pulse" />
                  <h4 className="font-orbitron font-bold text-white text-md tracking-wider">
                    TRANSMISSION SUCCESSFUL
                  </h4>
                  <p className="text-gray-400 text-xs max-w-xs">
                    Your inquiry has been stored securely in our MongoDB database. An admissions officer will contact you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-orbitron text-[10px] text-gray-400 uppercase tracking-widest">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Sarah Connor"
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
                      placeholder="e.g. +1 555-0100"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded glass-input"
                    />
                  </div>

                  {/* Email address */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-orbitron text-[10px] text-gray-400 uppercase tracking-widest">
                      Secure Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="e.g. s.connor@cyberdyne.net"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded glass-input"
                    />
                  </div>

                  {/* Personal message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-orbitron text-[10px] text-gray-400 uppercase tracking-widest">
                      Applicant Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows="4"
                      placeholder="Specify your academic goals or course interest details..."
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded glass-input resize-none"
                    ></textarea>
                  </div>

                  {/* Submit buttons */}
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="w-full flex items-center justify-center gap-2 py-3 mt-2 bg-gradient-to-r from-neonCyan to-blue-600 hover:scale-[1.02] text-white text-xs font-orbitron uppercase tracking-wider font-semibold rounded futuristic-btn shadow-neon-cyan disabled:opacity-50"
                  >
                    {formLoading ? (
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        Transmit Dossier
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

export default Education;
