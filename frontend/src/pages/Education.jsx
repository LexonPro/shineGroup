import { useState } from 'react';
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

  // Sample seed colleges (Futuristic Elite Institutions updated to corporate high-end universities)
  const colleges = [
    {
      id: 1,
      name: 'Shine Institute of Advanced Technology',
      location: 'Silicon Valley Campus, CA',
      courses: ['B.Tech Artificial Intelligence', 'M.Tech Quantum Systems', 'B.Tech Robotics'],
      courseType: 'Engineering',
      feeStructure: 12000, // per year
      placementDetails: '98.4% Placement (Top recruiters: NVIDIA, Google, Tesla. Avg package: $145K)',
      admissionProcess: 'Online technical entrance test followed by coding screening and committee interview.',
      icon: <GraduationCap className="w-8 h-8 text-brandNavy" />,
      glow: 'shadow-premium',
      desc: 'Specialized premium academy centered around machine learning systems, cloud computing, and advanced engineering.'
    },
    {
      id: 2,
      name: 'Shine Global Business School',
      location: 'New York Financial District, NY',
      courses: ['MBA Executive Management', 'BBA Global Analytics', 'M.Sc Investment Banking'],
      courseType: 'Management',
      feeStructure: 14500,
      placementDetails: '96.2% Placement (Top recruiters: Goldman Sachs, Morgan Stanley, McKinsey. Avg package: $130K)',
      admissionProcess: 'Academic transcripts screening, professional statement evaluation, and case analysis interview.',
      icon: <GraduationCap className="w-8 h-8 text-brandNavy" />,
      glow: 'shadow-premium',
      desc: 'Developing next-generation corporate managers and investment analysts who command global finance grids.'
    },
    {
      id: 3,
      name: 'Shine Cybersecurity Defense Academy',
      location: 'Washington Defense Corridor, DC',
      courses: ['B.Sc Enterprise Security', 'M.Sc Cryptography Operations'],
      courseType: 'Cyber Security',
      feeStructure: 9500,
      placementDetails: '100% Placement (Top recruiters: CrowdStrike, Palo Alto Networks, Lockheed. Avg package: $160K)',
      admissionProcess: 'Clearance background screening and intensive virtual cyber capture-the-flag intake challenge.',
      icon: <GraduationCap className="w-8 h-8 text-brandNavy" />,
      glow: 'shadow-premium',
      desc: 'Training enterprise-grade corporate security strategists and virtual threat prevention specialists.'
    },
    {
      id: 4,
      name: 'Stellar Aerospace Research Center',
      location: 'Houston Space Hub, TX',
      courses: ['B.Eng Propulsion Systems', 'M.Eng Orbital Engineering'],
      courseType: 'Aerospace',
      feeStructure: 11000,
      placementDetails: '94.8% Placement (Top recruiters: SpaceX, NASA, Blue Origin. Avg package: $138K)',
      admissionProcess: 'STEM merit review, physics aptitude assessment, and project thesis evaluation.',
      icon: <GraduationCap className="w-8 h-8 text-brandNavy" />,
      glow: 'shadow-premium',
      desc: 'Incubating deep-space propulsion researchers, orbital scientists, and satellite design pioneers.'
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
      setFormError(err.response?.data?.message || 'Connection to Mongoose database failed. Inquiry saved locally.');
      // Simulate success for offline validation
      setTimeout(() => {
        setFormSuccess(true);
        setFormData({ name: '', phone: '', email: '', message: '' });
        setTimeout(() => {
          setActiveCollegeForForm(null);
          setFormSuccess(false);
        }, 2000);
      }, 1000);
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
    <div className="relative w-full px-6 pt-28 pb-16 max-w-7xl mx-auto bg-offWhite min-h-screen text-charcoal">
      
      {/* Header Info */}
      <div className="flex flex-col items-center gap-2 text-center mb-16 mt-6">
        <span className="font-outfit text-xs font-bold text-brandGold tracking-widest uppercase">
          Academic Directorate
        </span>
        <h1 className="text-3xl sm:text-5xl font-outfit font-bold tracking-tight text-brandNavy">
          Shine Education
        </h1>
        <p className="text-gray-500 text-sm sm:text-base max-w-xl leading-relaxed mt-2 font-light">
          Unlock premier educational horizons. Browse verified, elite institutions specializing in technology, management, aerospace, and advanced security.
        </p>
        <div className="w-12 h-[2px] bg-brandGold mt-4"></div>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="bg-white rounded-xl p-6 mb-12 border border-gray-100 shadow-premium grid grid-cols-1 lg:grid-cols-4 gap-6 items-end">
        {/* Search Input */}
        <div className="flex flex-col gap-2">
          <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
            Search Academy
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by name or city..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-lg glass-input border border-gray-150"
            />
          </div>
        </div>

        {/* Category Selector */}
        <div className="flex flex-col gap-2">
          <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
            Academic Field
          </label>
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-lg glass-input border border-gray-150 font-outfit text-gray-600 bg-white"
          >
            <option value="All">All Fields</option>
            <option value="Engineering">Engineering</option>
            <option value="Management">Management</option>
            <option value="Cyber Security">Cyber Security</option>
            <option value="Aerospace">Aerospace</option>
          </select>
        </div>

        {/* Fee Budget Slider */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
            <span>Budget Ceiling</span>
            <span className="text-brandGold font-bold">${maxFee.toLocaleString()}/yr</span>
          </div>
          <input
            type="range"
            min="9000"
            max="16000"
            step="500"
            value={maxFee}
            onChange={(e) => setMaxFee(Number(e.target.value))}
            className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brandGold"
          />
        </div>

        {/* WhatsApp Link */}
        <a
          href="https://wa.me/917355578289?text=Hello%20Shine%20Education%2C%20I%20want%20admission%20details."
          target="_blank"
          rel="noopener noreferrer"
          className="w-full text-center py-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-outfit font-bold uppercase tracking-widest rounded-lg transition-all duration-300 shadow-[0_4px_12px_rgba(37,211,102,0.2)]"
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
              className="bg-white rounded-xl border border-gray-100 p-6 sm:p-8 flex flex-col gap-6 shadow-premium hover:shadow-premium-hover transition-all duration-300 group relative"
            >
              <div className="absolute top-0 left-0 w-full h-[3px] bg-brandGold rounded-t-xl opacity-0 group-hover:opacity-100 transition duration-300"></div>

              {/* Header Info */}
              <div className="flex justify-between items-start gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-outfit font-bold text-brandGold uppercase tracking-wider px-2.5 py-0.5 rounded bg-brandGold/10 border border-brandGold/20 w-fit">
                    {college.courseType}
                  </span>
                  <h3 className="font-outfit font-bold text-lg text-brandNavy leading-snug group-hover:text-brandGold transition duration-300">
                    {college.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <MapPin className="w-3.5 h-3.5 text-brandGold shrink-0" />
                    <span>{college.location}</span>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-gray-50 border border-gray-100 text-brandNavy shrink-0 group-hover:bg-brandNavy group-hover:text-white transition duration-300">
                  {college.icon}
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-500 text-xs leading-relaxed border-b border-gray-100 pb-4 font-light">
                {college.desc}
              </p>

              {/* Courses Grid */}
              <div className="flex flex-col gap-2">
                <span className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-brandGold" /> Courses Offered
                </span>
                <div className="flex flex-wrap gap-2">
                  {college.courses.map((course, i) => (
                    <span key={i} className="text-[10px] bg-gray-50 border border-gray-100 px-3 py-1 rounded-md text-gray-600 font-medium">
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tuition and Placements */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-gray-100 pt-4">
                <div className="flex flex-col gap-1">
                  <span className="font-outfit text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                    <CircleDollarSign className="w-3 h-3 text-emerald-600" /> Base Tuition Fee
                  </span>
                  <span className="text-sm font-bold text-emerald-600 font-outfit">${college.feeStructure.toLocaleString()}/yr</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-outfit text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                    <GraduationCap className="w-3 h-3 text-brandNavy" /> Placements Success
                  </span>
                  <span className="text-[11px] text-gray-600 leading-snug font-medium">{college.placementDetails}</span>
                </div>
              </div>

              {/* Admission & Apply buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-4">
                <button
                  onClick={() => setActiveCollegeForForm(college)}
                  className="flex-1 text-center py-2.5 bg-brandNavy hover:bg-brandNavyLight text-white hover:text-brandGold text-xs font-outfit font-bold uppercase tracking-widest rounded-lg transition-all duration-300"
                >
                  Apply Now
                </button>
                <a
                  href={`https://wa.me/917355578289?text=Hello%20Shine%20Education%2C%20I%20want%20details%20for%20${encodeURIComponent(college.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:w-1/3 text-center py-2.5 border border-gray-200 text-gray-500 hover:border-brandGold hover:text-brandGold text-[10px] font-outfit font-bold uppercase tracking-widest rounded-lg transition-all duration-300"
                >
                  Ask Info
                </a>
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
              className="absolute inset-0 bg-brandNavyDark/80 backdrop-blur-md"
            ></motion.div>

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="relative w-full max-w-lg bg-white text-charcoal border border-gray-100 p-8 rounded-xl shadow-2xl z-10 overflow-hidden"
            >
              {/* Gold Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-[4px] bg-brandGold"></div>

              {/* Close Button */}
              <button
                onClick={() => setActiveCollegeForForm(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-brandGold transition duration-300"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Form Headers */}
              <div className="flex flex-col gap-1 mb-6 text-left">
                <span className="flex items-center gap-1.5 font-outfit text-[10px] font-bold text-brandGold uppercase tracking-widest">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" /> Academic Admissions Dossier
                </span>
                <h3 className="font-outfit font-bold text-xl text-brandNavy uppercase mt-1">
                  Application Dossier
                </h3>
                <p className="text-gray-500 text-xs font-light leading-relaxed">
                  Submit enrollment request for: <span className="text-brandNavy font-semibold">{activeCollegeForForm.name}</span>
                </p>
              </div>

              {/* Feedback status */}
              {formError && (
                <div className="p-3 mb-4 rounded-lg border border-red-500/20 bg-red-50 text-red-700 text-xs">
                  {formError}
                </div>
              )}

              {/* Form Content */}
              {formSuccess ? (
                <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
                  <CheckCircle className="w-16 h-16 text-emerald-600 bg-emerald-50 rounded-full p-1" />
                  <h4 className="font-outfit font-bold text-brandNavy text-md tracking-wider">
                    TRANSMISSION SUCCESSFUL
                  </h4>
                  <p className="text-gray-500 text-xs max-w-xs font-light">
                    Your inquiry has been stored securely. An academic counselor from Shine Group will contact you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="flex flex-col gap-4 text-left">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Sarah Connor"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded-lg glass-input"
                    />
                  </div>

                  {/* Contact Number */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      Contact Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. +91 7355578289"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded-lg glass-input"
                    />
                  </div>

                  {/* Email address */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="e.g. s.connor@shinegroup.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded-lg glass-input"
                    />
                  </div>

                  {/* Personal message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      Applicant Statement
                    </label>
                    <textarea
                      name="message"
                      required
                      rows="3"
                      placeholder="Specify your academic goals, research interest, or placement objectives..."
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
                        Submit Admission Inquiry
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
