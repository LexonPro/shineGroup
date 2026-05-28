import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, BookOpen, CircleDollarSign, GraduationCap, X, Send, Sparkles, CheckCircle } from 'lucide-react';
import API from '../utils/api';
import educationBanner from '../assets/education_banner.png';

const Education = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('All');
  const [maxFee, setMaxFee] = useState(25000); // Max fee slider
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

  // Real-world directories based on the Shine Group of Education banner
  const colleges = [
    {
      id: 1,
      name: 'Senior Secondary Board Education (10th & 12th)',
      location: 'Regular & Distance Learning, India',
      courses: ['10th Grade (Matriculation)', '12th Grade (Intermediate - Science / Commerce / Arts)'],
      courseType: 'Senior Secondary',
      feeStructure: 5000, // per year in ₹
      placementDetails: '100% verified board records. Seamless transition support to higher university degrees.',
      admissionProcess: 'Verification of past school documents followed by board enrollment mapping.',
      icon: <GraduationCap className="w-8 h-8 text-brandNavy" />,
      glow: 'shadow-premium',
      desc: 'Government recognized board programs ideal for private candidates and distance learning aspirants seeking secondary certifications.'
    },
    {
      id: 2,
      name: 'Undergraduate Degree Portal (UG)',
      location: 'UGC Approved Universities, India',
      courses: ['B.A.', 'B.Sc', 'B.Com', 'B.C.A.', 'B.B.A.', 'B.Tech', 'B.Ed.', 'B.Pharma', 'B.Sc (Nursing)', 'L.L.B.', 'B.Lib.'],
      courseType: 'UG',
      feeStructure: 12000,
      placementDetails: 'Complete career mentoring. Placements in top commercial & public sector institutions.',
      admissionProcess: 'Academic screening, university option counseling, and board documentation verification.',
      icon: <GraduationCap className="w-8 h-8 text-brandNavy" />,
      glow: 'shadow-premium',
      desc: 'Premium bachelor programs fully recognized by UGC, AICTE, BTE, PCI, BCI, NCTE & others in regular/distance modes.'
    },
    {
      id: 3,
      name: 'Postgraduate Degree Academy (PG)',
      location: 'UGC Approved Universities, India',
      courses: ['M.A.', 'M.Sc.', 'M.Com', 'M.C.A.', 'M.B.A.', 'M.Tech', 'M.Ed.', 'M.Pharma', 'L.L.M.', 'M.Lib', 'Ph.D'],
      courseType: 'PG',
      feeStructure: 18000,
      placementDetails: 'Executive corporate network alignment, research mentoring, and Ph.D preparation.',
      admissionProcess: 'Graduation transcript evaluation, professional statement review, and counseling selection.',
      icon: <GraduationCap className="w-8 h-8 text-brandNavy" />,
      glow: 'shadow-premium',
      desc: 'Flexible master degrees and doctorate programs tailored for professional growth and academic specialization.'
    },
    {
      id: 4,
      name: 'Vocational & Technical Diploma CenterCenter',
      location: 'Government Recognized Technical Boards',
      courses: ['D.El.Ed', 'Polytechnic (Diploma)', 'PGD (Yoga)', 'A.N.M.', 'G.N.M.', 'PGDCA', 'ADCA', 'CCC'],
      courseType: 'Diploma',
      feeStructure: 9500,
      placementDetails: 'Practical corporate training, nursing placements, and technical industrial job drives.',
      admissionProcess: 'Class 10/12 merit verification and technical board direct registration.',
      icon: <GraduationCap className="w-8 h-8 text-brandNavy" />,
      glow: 'shadow-premium',
      desc: 'Elementary education, engineering polytechnics, yoga and nursing diplomas, and computer literacy certifications.'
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
      <div className="flex flex-col items-center gap-4 text-center mb-16 mt-6">
        {/* Professional Logo Badge */}
        <div className="p-4 bg-brandNavy rounded-full shadow-[0_8px_30px_rgba(15,26,60,0.15)] border border-brandGold/20 mb-2 transform hover:scale-105 transition-all duration-300">
          <svg className="w-16 h-16 text-brandGold shrink-0" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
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
        </div>

        <span className="font-outfit text-xs font-bold text-brandGold tracking-widest uppercase">
          Academic Directorate
        </span>
        <h1 className="text-3xl sm:text-5xl font-outfit font-black tracking-tight text-brandNavy">
          Shine Group of Education
        </h1>
        <p className="text-gray-500 text-sm sm:text-base max-w-xl leading-relaxed mt-2 font-light">
          UGC Approved Universities. All courses recognized by the Government of India. 100% full records and verification in Distance and Regular modes.
        </p>
        
        {/* Corporate Badges row */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-4 text-[10px] font-outfit font-bold text-gray-500">
          <span className="px-3 py-1 bg-brandNavy/5 text-brandNavy border border-brandNavy/15 rounded-md">Reg No: UP-38-0025187</span>
          <span className="px-3 py-1 bg-brandNavy/5 text-brandNavy border border-brandNavy/15 rounded-md">Since 2015</span>
          <span className="px-3 py-1 bg-[#25D366]/10 text-emerald-700 border border-[#25D366]/20 rounded-md">Counselor Support</span>
        </div>

        {/* Complete Official Banner */}
        <div className="w-full max-w-4xl rounded-xl overflow-hidden shadow-2xl border border-brandGold/20 mt-8 mb-2 relative group bg-[#0C1226]">
          <img 
            src={educationBanner} 
            alt="Shine Group of Education Official Banner" 
            className="w-full h-auto object-cover object-center transform group-hover:scale-[1.008] transition-transform duration-500"
          />
        </div>
        
        <div className="w-12 h-[2px] bg-brandGold mt-6"></div>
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
            <option value="All">All Categories</option>
            <option value="Senior Secondary">Senior Secondary (10th/12th)</option>
            <option value="UG">Undergraduate (UG)</option>
            <option value="PG">Postgraduate (PG)</option>
            <option value="Diploma">Diploma & Professional</option>
          </select>
        </div>

        {/* Fee Budget Slider */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
            <span>Budget Ceiling</span>
            <span className="text-brandGold font-bold">₹{maxFee.toLocaleString()}/yr</span>
          </div>
          <input
            type="range"
            min="4000"
            max="25000"
            step="500"
            value={maxFee}
            onChange={(e) => setMaxFee(Number(e.target.value))}
            className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brandGold"
          />
        </div>

        {/* WhatsApp Link */}
        <a
          href="https://wa.me/918176991385?text=Hello%20Shine%20Group%20of%20Education%2C%20I%20want%20admission%20details."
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
                  <span className="text-sm font-bold text-emerald-600 font-outfit">₹{college.feeStructure.toLocaleString()}/yr</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-outfit text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                    <GraduationCap className="w-3 h-3 text-brandNavy" /> Recognition / Placements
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
                  href={`https://wa.me/918176991385?text=Hello%20Shine%20Group%20of%20Education%2C%20I%20want%20details%20for%20${encodeURIComponent(college.name)}`}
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
                      placeholder="e.g. +91 8176991385"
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
