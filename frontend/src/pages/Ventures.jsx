import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, CheckCircle, Search, CircleDollarSign, Percent, ShieldCheck, Settings, Wrench, X, Send, Sparkles } from 'lucide-react';
import API from '../utils/api';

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
    city: '',
    budget: '$5,000 - $10,000',
    message: '',
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');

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
      glow: 'shadow-neon-cyan',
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
      glow: 'shadow-neon-green',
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
      glow: 'shadow-neon-purple',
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
      glow: 'shadow-neon-pink',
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
      if (res.data.success) {
        setFormSuccess(true);
        setFormData({ name: '', phone: '', city: '', budget: '$5,000 - $10,000', message: '' });
        setTimeout(() => {
          setActiveProductForForm(null);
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
    <div className="relative w-full px-6 py-12 max-w-7xl mx-auto">
      {/* Sci-Fi Grid lines */}
      <div className="absolute inset-0 cyber-grid -z-20 pointer-events-none opacity-20"></div>

      {/* 1. SECTION HEADER */}
      <div className="flex flex-col items-center gap-3 text-center mb-16">
        <span className="font-orbitron text-xs text-neonGreen tracking-widest uppercase text-glow-green">
          Renewable Energy Engine
        </span>
        <h1 className="text-3xl sm:text-5xl font-orbitron font-extrabold uppercase tracking-wide text-white">
          SHINE VENTURES
        </h1>
        <p className="text-gray-400 text-xs sm:text-sm max-w-xl leading-relaxed">
          Pioneering solar grid designs. Estimate state incentives using our virtual subsidy calculator and review commercial product options instantly.
        </p>
        <div className="w-24 h-[2px] bg-neonGreen mt-2"></div>
      </div>

      {/* 2. REAL-TIME SUBSIDY & ESTIMATOR CALCULATOR */}
      <div className="glass-card rounded-xl p-8 mb-16 border border-glassBorder relative overflow-hidden">
        {/* Decorative corner glows */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-neonGreen/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-neonCyan/10 rounded-full blur-2xl"></div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Inputs Section */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-orbitron text-[9px] text-neonGreen uppercase tracking-widest flex items-center gap-1.5">
                <Settings className="w-3.5 h-3.5" /> Interactive Calculator
              </span>
              <h3 className="font-orbitron font-bold text-lg text-white uppercase leading-snug">
                ESTIMATE YOUR GRID SOLAR CAPACITY
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Slide or adjust the target system size in Kilowatts (kW) to simulate installation materials, counts, government grants, and total savings.
              </p>
            </div>

            {/* Slider control */}
            <div className="flex flex-col gap-3">
              <div className="flex justify-between font-orbitron text-xs text-white">
                <span>Target System Load</span>
                <span className="text-neonGreen text-glow-green font-bold">{calculatorInput} kW Grid</span>
              </div>
              <input
                type="range"
                min="2"
                max="25"
                step="1"
                value={calculatorInput}
                onChange={(e) => setCalculatorInput(Number(e.target.value))}
                className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-neonGreen"
              />
              <span className="text-[10px] text-gray-500 font-orbitron">
                *Typically: 3-5kW for residential homes, 10kW+ for light commercial operations.
              </span>
            </div>

            {/* CTA action to apply with computed kW */}
            <button
              onClick={() => setActiveProductForForm({ brandName: `Solar Setup Grid (${calculatorInput} kW)` })}
              className="py-3 bg-gradient-to-r from-neonGreen to-emerald-600 hover:scale-[1.02] text-white text-xs font-orbitron uppercase font-semibold tracking-wider rounded futuristic-btn shadow-neon-green"
            >
              Request Custom Quote For {calculatorInput}kW System
            </button>
          </div>

          {/* Computations Section */}
          <div className="grid grid-cols-2 gap-6 bg-darkCanvas/60 p-6 rounded-lg border border-glassBorder relative">
            <div className="flex flex-col gap-1">
              <span className="font-orbitron text-[9px] text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                <Sun className="w-3 h-3 text-neonGreen animate-spin-slow" /> PV Panels Required
              </span>
              <span className="text-xl font-bold font-orbitron text-white">~{setupMetrics.panelsNeeded} Units</span>
              <span className="text-[9px] text-gray-500">Based on 450W capacity</span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-orbitron text-[9px] text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                <Percent className="w-3 h-3 text-neonCyan" /> Federal Incentive (30%)
              </span>
              <span className="text-xl font-bold font-orbitron text-neonCyan text-glow-cyan">-${setupMetrics.subsidy.toLocaleString()}</span>
              <span className="text-[9px] text-gray-500">Standard clean energy rebate</span>
            </div>

            <div className="flex flex-col gap-1 border-t border-glassBorder pt-4">
              <span className="font-orbitron text-[9px] text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                <Wrench className="w-3 h-3 text-neonPurple" /> Material & Labor Setup
              </span>
              <span className="text-xs font-semibold font-orbitron text-gray-300">${setupMetrics.grossCost.toLocaleString()}</span>
              <span className="text-[9px] text-gray-500">Inc. installation fee</span>
            </div>

            <div className="flex flex-col gap-1 border-t border-glassBorder pt-4">
              <span className="font-orbitron text-[9px] text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
                <CircleDollarSign className="w-3 h-3 text-neonGreen" /> Estimated Net Cost
              </span>
              <span className="text-md font-bold font-orbitron text-neonGreen text-glow-green">${setupMetrics.netCost.toLocaleString()}</span>
              <span className="text-[9px] text-gray-500">After subsidy deductions</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. SHIELD WARNING: SUBSIDY ALERT */}
      <div className="mb-16 flex items-center gap-4 p-4 rounded border border-neonCyan/20 bg-neonCyan/5 max-w-4xl mx-auto">
        <Percent className="w-8 h-8 text-neonCyan shrink-0 shadow-neon-cyan p-1 rounded bg-white/5" />
        <div className="flex flex-col">
          <span className="font-orbitron text-[10px] text-neonCyan font-bold uppercase tracking-wider">
            Government Clean Energy Subsidy Active
          </span>
          <p className="text-gray-400 text-xs">
            Subsidies of up to 30% are currently active for all residential and commercial off-grid solar panels installations. Shine Group provides automated paperwork filing with local utilities.
          </p>
        </div>
      </div>

      {/* 4. PRODUCT COMPARISON MATRIX TITLE */}
      <div className="flex flex-col items-center gap-3 text-center mb-12">
        <span className="font-orbitron text-xs text-neonCyan tracking-widest uppercase text-glow-cyan">
          Hardware Inventory
        </span>
        <h2 className="text-2xl sm:text-3xl font-orbitron font-extrabold uppercase tracking-wide text-white">
          BRAND COMPARISONS & HARDWARE
        </h2>
        <div className="w-16 h-[1.5px] bg-neonCyan mt-1"></div>
      </div>

      {/* SEARCH AND FILTERS FOR PRODUCTS */}
      <div className="glass-card rounded-lg p-5 mb-10 border border-glassBorder grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
        <div className="flex flex-col gap-2">
          <label className="font-orbitron text-[10px] text-gray-400 uppercase tracking-widest">
            Search Solar brand
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by brand name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded glass-input border border-glassBorder"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-orbitron text-[10px] text-gray-400 uppercase tracking-widest">
            Minimum Warranty Limit
          </label>
          <select
            value={minWarranty}
            onChange={(e) => setMinWarranty(Number(e.target.value))}
            className="w-full px-3 py-2 text-xs rounded glass-input border border-glassBorder font-orbitron text-gray-300"
          >
            <option value="0">All Warranties</option>
            <option value="15">15+ Years</option>
            <option value="25">25+ Years</option>
            <option value="30">30+ Years</option>
          </select>
        </div>

        <a
          href="https://wa.me/919876543210?text=Hello%20Shine%20Ventures%2C%20I%20want%20solar%20panel%20details."
          target="_blank"
          rel="noopener noreferrer"
          className="w-full text-center py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-orbitron uppercase font-bold tracking-wider rounded transition duration-300 shadow-[0_4px_15px_rgba(16,185,129,0.3)]"
        >
          Consult on WhatsApp
        </a>
      </div>

      {/* 5. PRODUCT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence>
          {filteredProducts.map((prod) => (
            <motion.div
              key={prod.id}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-lg p-6 border border-glassBorder flex flex-col gap-5 justify-between"
            >
              {/* Product Header */}
              <div className="flex flex-col gap-1">
                <span className="text-[8px] font-orbitron font-semibold text-neonGreen uppercase tracking-widest bg-neonGreen/5 border border-neonGreen/20 px-2 py-0.5 rounded w-fit">
                  {prod.efficiency} Efficiency
                </span>
                <h3 className="font-orbitron font-bold text-sm text-white group-hover:text-glow-cyan tracking-wider">
                  {prod.brandName}
                </h3>
                <span className="text-[10px] text-gray-500 font-orbitron">{prod.wattCapacity} Watt Peak Capacity</span>
              </div>

              {/* Cost Metrics */}
              <div className="flex flex-col gap-2 bg-darkCanvas/40 p-3.5 rounded border border-glassBorder text-xs text-gray-400">
                <div className="flex justify-between">
                  <span>Unit Cost:</span>
                  <span className="text-white font-semibold">${prod.price}</span>
                </div>
                <div className="flex justify-between text-neonGreen">
                  <span>Govt Subsidy:</span>
                  <span className="font-semibold">-${prod.subsidyAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span>Installation:</span>
                  <span>+${prod.installationCost}</span>
                </div>
                <hr className="border-glassBorder my-1" />
                <div className="flex justify-between text-white font-bold">
                  <span>Net Price:</span>
                  <span className="text-neonGreen text-glow-green font-orbitron">${prod.price - prod.subsidyAmount + prod.installationCost}</span>
                </div>
              </div>

              {/* Warranty */}
              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                <ShieldCheck className="w-4 h-4 text-neonGreen shrink-0" />
                <span>{prod.warranty} Year Full Warranty</span>
              </div>

              {/* Apply / Order CTA */}
              <button
                onClick={() => setActiveProductForForm(prod)}
                className="w-full py-2 bg-gradient-to-r from-neonGreen to-emerald-600 hover:scale-[1.02] text-white text-[10px] font-orbitron uppercase tracking-widest font-semibold rounded futuristic-btn"
              >
                Inquire Brand
              </button>

            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* VENTURES INQUIRY FORM MODAL OVERLAY */}
      <AnimatePresence>
        {activeProductForForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProductForForm(null)}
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
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-neonGreen to-emerald-600"></div>

              {/* Close Button */}
              <button
                onClick={() => setActiveProductForForm(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white transition duration-300"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Form Headers */}
              <div className="flex flex-col gap-2 mb-6">
                <span className="flex items-center gap-1.5 font-orbitron text-[9px] text-neonGreen uppercase tracking-widest text-glow-green">
                  <Sparkles className="w-3 h-3 animate-spin-slow" /> Solar Operations
                </span>
                <h3 className="font-orbitron font-extrabold text-md text-white uppercase">
                  SOLAR INTAKE FILE
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Product Choice: <span className="text-white font-semibold">{activeProductForForm.brandName}</span>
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
                    Your inquiry has been stored securely in our MongoDB database. A solar grid engineer will contact you shortly.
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
                      placeholder="e.g. John Miller"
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
                      placeholder="e.g. +1 555-0155"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded glass-input"
                    />
                  </div>

                  {/* City */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-orbitron text-[10px] text-gray-400 uppercase tracking-widest">
                      City / Installation Site
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      placeholder="e.g. Boston"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded glass-input"
                    />
                  </div>

                  {/* Budget selector */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-orbitron text-[10px] text-gray-400 uppercase tracking-widest">
                      Project Budget Range
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded glass-input font-orbitron text-gray-300"
                    >
                      <option value="Less than $5,000">Less than $5,000</option>
                      <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                      <option value="$10,000 - $25,000">$10,000 - $25,000</option>
                      <option value="More than $25,000">More than $25,000</option>
                    </select>
                  </div>

                  {/* Personal message */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-orbitron text-[10px] text-gray-400 uppercase tracking-widest">
                      Requirements & Details
                    </label>
                    <textarea
                      name="message"
                      required
                      rows="3"
                      placeholder="Mention your roof dimensions or consumption patterns if known..."
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded glass-input resize-none"
                    ></textarea>
                  </div>

                  {/* Submit buttons */}
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="w-full flex items-center justify-center gap-2 py-3 mt-2 bg-gradient-to-r from-neonGreen to-emerald-600 hover:scale-[1.02] text-white text-xs font-orbitron uppercase tracking-wider font-semibold rounded futuristic-btn shadow-neon-green"
                  >
                    {formLoading ? (
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        Transmit Inquiry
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
