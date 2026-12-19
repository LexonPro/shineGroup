import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, CheckCircle, Search, CircleDollarSign, Percent, ShieldCheck, Settings, Wrench, X, Send, Sparkles } from 'lucide-react';
import API from '../utils/api';
import venturesLogo from '../assets/ventures_logo.jpg';

const Ventures = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [minWarranty, setMinWarranty] = useState(0); // Filters solar panels
  const [calculatorInput, setCalculatorInput] = useState(5); // 5 kW default
  
  // Modal state
  const [activeProductForForm, setActiveProductForForm] = useState(null);
  
  // Inquiry Form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    budget: '$5,000 - $10,000',
    message: '',
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');
  const closeTimerRef = useRef(null);

  const closeModal = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setActiveProductForForm(null);
    setFormError('');
    setFormSuccess(false);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && activeProductForForm) {
        closeModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, [activeProductForForm]);

  // Sample Solar Products data
  const products = [
    {
      id: 1,
      brandName: 'Lumina Grid X',
      wattCapacity: 440,
      price: 1200,
      subsidyAmount: 360, // 30% Govt subsidy
      warranty: 25, // Years
      installationCost: 400,
      efficiency: '22.4%',
      glow: 'shadow-premium',
    },
    {
      id: 2,
      brandName: 'Nexa Helios Pro',
      wattCapacity: 500,
      price: 1600,
      subsidyAmount: 480,
      warranty: 30,
      installationCost: 450,
      efficiency: '23.1%',
      glow: 'shadow-premium',
    },
    {
      id: 3,
      brandName: 'Tesla Solar v4',
      wattCapacity: 480,
      price: 2100,
      subsidyAmount: 630,
      warranty: 25,
      installationCost: 700,
      efficiency: '22.8%',
      glow: 'shadow-premium',
    },
    {
      id: 4,
      brandName: 'Longi Hi-MO 6',
      wattCapacity: 450,
      price: 950,
      subsidyAmount: 285,
      warranty: 15,
      installationCost: 350,
      efficiency: '21.8%',
      glow: 'shadow-premium',
    }
  ];

  // Handle inquiry forms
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
        requirement: `Solar Grid: ${activeProductForForm ? activeProductForForm.brandName : 'General Inquiry'} | Calc Setup: ${calculatorInput}kW`,
      };

      const res = await API.post('/inquiries/ventures', payload);
      if (res.data?.success) {
        setFormSuccess(true);
        setFormData({ name: '', phone: '', email: '', city: '', budget: '$5,000 - $10,000', message: '' });
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
        closeTimerRef.current = setTimeout(() => {
          setActiveProductForForm(null);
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

  // Filter products list
  const filteredProducts = products.filter((prod) => {
    const matchesSearch = prod.brandName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesWarranty = prod.warranty >= minWarranty;
    return matchesSearch && matchesWarranty;
  });

  // Calculate live subsidy metrics
  const calculateSolarSetup = (kW) => {
    const panelsNeeded = Math.ceil((kW * 1000) / 450); // assume 450W average panel
    const averageMaterialPrice = kW * 1100; // $1100 per kW avg
    const averageInstallationPrice = kW * 250; // $250 per kW avg
    const grossCost = averageMaterialPrice + averageInstallationPrice;
    const governmentSubsidy = grossCost * 0.3; // 30% subsidy standard
    const netCost = grossCost - governmentSubsidy;

    return {
      panelsNeeded,
      materialCost: averageMaterialPrice,
      installationCost: averageInstallationPrice,
      grossCost,
      subsidy: governmentSubsidy,
      netCost,
    };
  };

  const setupMetrics = calculateSolarSetup(calculatorInput);

  return (
    <div className="relative w-full px-6 pt-28 pb-16 max-w-7xl mx-auto bg-offWhite min-h-screen text-charcoal">
      
      {/* 1. SECTION HEADER */}
      <div className="flex flex-col items-center gap-4 text-center mb-16 mt-6">
        {/* Professional Logo Badge */}
        <div className="p-1 bg-white rounded-full shadow-[0_8px_30px_rgba(15,26,60,0.15)] border border-brandGold/20 mb-2 transform hover:scale-105 transition-all duration-300 w-24 h-24 overflow-hidden flex items-center justify-center">
          <img 
            src={venturesLogo} 
            alt="Shine Ventures Official Logo" 
            className="w-full h-full object-cover rounded-full"
          />
        </div>

        <span className="font-outfit text-xs font-bold text-brandGold tracking-widest uppercase">
          Renewable Energy Engine
        </span>
        <h1 className="text-3xl sm:text-5xl font-outfit font-bold tracking-tight text-brandNavy">
          Shine Ventures
        </h1>
        <p className="text-gray-500 text-sm sm:text-base max-w-xl leading-relaxed mt-2 font-light">
          Pioneering premium solar grid designs and sustainable setups. Estimate state incentives using our interactive subsidy calculator and explore verified hardware options instantly.
        </p>
        <div className="w-12 h-[2px] bg-brandGold mt-4"></div>
      </div>

      {/* 2. REAL-TIME SUBSIDY & ESTIMATOR CALCULATOR */}
      <div className="bg-white rounded-xl p-8 mb-16 border border-gray-100 shadow-premium relative overflow-hidden">
        {/* Subtle decorative background gradients */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-brandGold/5 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-brandNavy/5 rounded-full blur-2xl"></div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          
          {/* Inputs Section */}
          <div className="flex flex-col gap-6 text-left">
            <div className="flex flex-col gap-2">
              <span className="font-outfit text-[11px] font-bold text-brandGold uppercase tracking-wider flex items-center gap-1.5">
                <Settings className="w-4 h-4 shrink-0" /> Interactive Estimator
              </span>
              <h3 className="font-outfit font-bold text-xl text-brandNavy uppercase leading-snug">
                Estimate Your Solar Capacity
              </h3>
              <p className="text-gray-500 text-xs leading-relaxed font-light">
                Slide the range handle below to adjust the target system load in Kilowatts (kW) to simulate installation materials, module counts, federal subsidies, and total net savings.
              </p>
            </div>

            {/* Slider control */}
            <div className="flex flex-col gap-3">
              <div className="flex justify-between font-outfit text-xs font-bold text-brandNavy">
                <span>Target System Load</span>
                <span className="text-brandGold font-bold">{calculatorInput} kW Grid Setup</span>
              </div>
              <input
                type="range"
                min="2"
                max="25"
                step="1"
                value={calculatorInput}
                onChange={(e) => setCalculatorInput(Number(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brandGold"
              />
              <span className="text-[10px] text-gray-400 font-light font-outfit">
                *Typically: 3-5kW for residential homes, 10kW+ for light commercial operations.
              </span>
            </div>

            {/* CTA action to apply with computed kW */}
            <button
              onClick={() => {
                setFormError('');
                setFormSuccess(false);
                setActiveProductForForm({ brandName: `Solar Setup Grid (${calculatorInput} kW)` });
              }}
              className="py-3 bg-brandNavy hover:bg-brandNavyLight text-white hover:text-brandGold text-xs font-outfit font-bold uppercase tracking-widest rounded-lg transition-all duration-300 shadow-md"
            >
              Request Quote For {calculatorInput}kW System
            </button>
          </div>

          {/* Computations Section */}
          <div className="grid grid-cols-2 gap-6 bg-gray-50 p-6 rounded-xl border border-gray-100 text-left">
            <div className="flex flex-col gap-1">
              <span className="font-outfit text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-brandGold shrink-0" /> PV Panels Required
              </span>
              <span className="text-xl font-bold font-outfit text-brandNavy">~{setupMetrics.panelsNeeded} Units</span>
              <span className="text-[10px] text-gray-400 font-light">Based on 450W modules</span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-outfit text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <Percent className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Govt Incentive (30%)
              </span>
              <span className="text-xl font-bold font-outfit text-emerald-600">-${setupMetrics.subsidy.toLocaleString()}</span>
              <span className="text-[10px] text-gray-400 font-light">Clean energy utility rebate</span>
            </div>

            <div className="flex flex-col gap-1 border-t border-gray-200 pt-4">
              <span className="font-outfit text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5 text-brandNavy shrink-0" /> Gross Setup Cost
              </span>
              <span className="text-xs font-semibold font-outfit text-gray-600">${setupMetrics.grossCost.toLocaleString()}</span>
              <span className="text-[10px] text-gray-400 font-light">Materials &amp; installation</span>
            </div>

            <div className="flex flex-col gap-1 border-t border-gray-200 pt-4">
              <span className="font-outfit text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <CircleDollarSign className="w-3.5 h-3.5 text-brandGold shrink-0" /> Estimated Net Cost
              </span>
              <span className="text-base font-bold font-outfit text-brandNavy">${setupMetrics.netCost.toLocaleString()}</span>
              <span className="text-[10px] text-gray-400 font-light">After subsidy deduction</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. ALERT / WARNING PILL */}
      <div className="mb-16 flex items-center gap-4 p-5 rounded-xl border border-brandGold/20 bg-brandGold/5 max-w-4xl mx-auto text-left">
        <Percent className="w-8 h-8 text-brandGold shrink-0 p-1.5 rounded-full bg-white border border-brandGold/20" />
        <div className="flex flex-col gap-0.5">
          <span className="font-outfit text-xs font-bold text-brandGold uppercase tracking-wider leading-none">
            Government Clean Energy Subsidy Active
          </span>
          <p className="text-gray-500 text-xs font-light">
            Incentives of up to 30% are currently active for both residential and commercial solar installations. Shine Group provides automated paperwork filing with local utilities.
          </p>
        </div>
      </div>

      {/* 4. PRODUCT COMPARISON MATRIX TITLE */}
      <div className="flex flex-col items-center gap-2 text-center mb-12">
        <span className="font-outfit text-xs font-bold text-brandGold tracking-widest uppercase">
          Hardware Inventory
        </span>
        <h2 className="text-2xl sm:text-3xl font-outfit font-bold tracking-tight text-brandNavy">
          Brand Comparisons &amp; Hardware
        </h2>
        <div className="w-12 h-[2px] bg-brandGold mt-3"></div>
      </div>

      {/* SEARCH AND FILTERS FOR PRODUCTS */}
      <div className="bg-white rounded-xl p-5 mb-10 border border-gray-100 shadow-premium grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
        <div className="flex flex-col gap-2 text-left">
          <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
            Search Solar Brand
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by brand name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-lg glass-input border border-gray-200"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 text-left">
          <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
            Minimum Warranty
          </label>
          <select
            value={minWarranty}
            onChange={(e) => setMinWarranty(Number(e.target.value))}
            className="w-full px-3 py-2 text-xs rounded-lg glass-input border border-gray-200 font-outfit text-gray-600 bg-white"
          >
            <option value="0">All Warranties</option>
            <option value="15">15+ Years</option>
            <option value="25">25+ Years</option>
            <option value="30">30+ Years</option>
          </select>
        </div>

        <a
          href="https://wa.me/918176991385?text=Hello%20Shine%20Ventures%2C%20I%20want%20solar%20panel%20details."
          target="_blank"
          rel="noopener noreferrer"
          className="w-full text-center py-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-outfit font-bold uppercase tracking-widest rounded-lg transition duration-300 shadow-[0_4px_12px_rgba(37,211,102,0.2)]"
        >
          Consult on WhatsApp
        </a>
      </div>

      {/* 5. PRODUCT CARDS */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 shadow-premium p-12 text-center flex flex-col items-center gap-4">
          <Sun className="w-10 h-10 text-gray-300" />
          <p className="font-outfit font-bold text-brandNavy text-sm uppercase tracking-wider">No Matching Solar Hardware</p>
          <p className="text-xs text-gray-500 font-light">Try adjusting your brand search or minimum warranty filter.</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setMinWarranty(0);
            }}
            className="px-5 py-2 rounded-lg bg-brandNavy text-white hover:text-brandGold text-xs font-outfit font-bold uppercase tracking-widest transition"
          >
            Reset Filters
          </button>
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence>
          {filteredProducts.map((prod) => (
            <motion.div
              key={prod.id}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-xl p-6 border border-gray-100 flex flex-col gap-5 justify-between shadow-premium hover:shadow-premium-hover transition-all duration-300 group relative text-left"
            >
              <div className="absolute top-0 left-0 w-full h-[3px] bg-brandGold rounded-t-xl opacity-0 group-hover:opacity-100 transition duration-300"></div>

              {/* Product Header */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-outfit font-bold text-brandGold uppercase tracking-wider bg-brandGold/10 border border-brandGold/20 px-2.5 py-0.5 rounded w-fit">
                  {prod.efficiency} Efficiency
                </span>
                <h3 className="font-outfit font-bold text-base text-brandNavy mt-1 group-hover:text-brandGold transition duration-300">
                  {prod.brandName}
                </h3>
                <span className="text-[10px] text-gray-400 font-light font-outfit">{prod.wattCapacity} Watt Peak Capacity</span>
              </div>

              {/* Cost Metrics */}
              <div className="flex flex-col gap-2 bg-gray-50 p-4 rounded-lg border border-gray-100 text-xs text-gray-500 font-medium">
                <div className="flex justify-between">
                  <span>Unit Cost:</span>
                  <span className="text-brandNavy font-semibold">${prod.price}</span>
                </div>
                <div className="flex justify-between text-emerald-600">
                  <span>Govt Subsidy:</span>
                  <span className="font-semibold">-${prod.subsidyAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span>Installation:</span>
                  <span>+${prod.installationCost}</span>
                </div>
                <hr className="border-gray-200 my-1.5" />
                <div className="flex justify-between text-brandNavy font-bold">
                  <span>Net Price:</span>
                  <span className="text-emerald-600 font-bold">${prod.price - prod.subsidyAmount + prod.installationCost}</span>
                </div>
              </div>

              {/* Warranty */}
              <div className="flex items-center gap-2 text-xs text-gray-500 font-light">
                <ShieldCheck className="w-4 h-4 text-brandGold shrink-0" />
                <span>{prod.warranty} Year Full Warranty</span>
              </div>

              {/* Apply / Order CTA */}
              <button
                onClick={() => {
                  setFormError('');
                  setFormSuccess(false);
                  setActiveProductForForm(prod);
                }}
                className="w-full py-2.5 bg-brandNavy hover:bg-brandNavyLight text-white hover:text-brandGold text-xs font-outfit font-bold uppercase tracking-widest rounded-lg transition duration-300"
              >
                Inquire Brand Quote
              </button>

            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      )}

      {/* VENTURES INQUIRY FORM MODAL OVERLAY */}
      <AnimatePresence>
        {activeProductForForm && (
          <div role="dialog" aria-modal="true" aria-labelledby="ventures-modal-title" className="fixed inset-0 z-50 flex items-center justify-center p-6">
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
              {/* Top Accent Line */}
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
                  <Sparkles className="w-3.5 h-3.5 shrink-0 animate-pulse" /> Solar Solutions Division
                </span>
                <h3 id="ventures-modal-title" className="font-outfit font-bold text-xl text-brandNavy uppercase mt-1">
                  Solar Inquiry File
                </h3>
                <p className="text-gray-500 text-xs font-light">
                  Hardware Selection: <span className="text-brandNavy font-semibold">{activeProductForForm.brandName}</span>
                </p>
              </div>

              {/* Alert status */}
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
                    Your inquiry has been registered securely. A solar infrastructure representative will contact you shortly.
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
                      minLength={2}
                      maxLength={100}
                      placeholder="e.g. John Miller"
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
                      placeholder="e.g. +91 7355578289"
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
                      placeholder="e.g. john@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded-lg glass-input"
                    />
                  </div>

                  {/* City */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      Installation Site / City
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      minLength={2}
                      maxLength={120}
                      placeholder="e.g. Mumbai"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded-lg glass-input"
                    />
                  </div>

                  {/* Budget selector */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      Estimated Project Budget
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded-lg glass-input font-outfit text-gray-600 bg-white"
                    >
                      <option value="Less than $5,000">Less than $5,000</option>
                      <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                      <option value="$10,000 - $25,000">$10,000 - $25,000</option>
                      <option value="More than $25,000">More than $25,000</option>
                    </select>
                  </div>

                  {/* Requirements message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      Site Details
                    </label>
                    <textarea
                      name="message"
                      required
                      minLength={5}
                      maxLength={2000}
                      rows="2"
                      placeholder="Roof dimensions, shading, average monthly electrical bill info..."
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
                        Submit Ventures Inquiry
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

export default Ventures;
