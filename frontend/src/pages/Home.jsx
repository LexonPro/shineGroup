import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Sun, Shield, ArrowRight, ShieldCheck, Zap, Award, Users, Cpu } from 'lucide-react';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  const divisionCards = [
    {
      title: 'Shine Education',
      description: 'Navigating elite pathways to top tier global universities and technical institutes. High success admissions with guaranteed placement track records.',
      icon: <BookOpen className="w-10 h-10 text-neonCyan" />,
      link: '/education',
      color: 'from-neonCyan to-blue-600',
      glow: 'shadow-neon-cyan',
      tag: 'Academy Portal'
    },
    {
      title: 'Shine Ventures',
      description: 'Leading the green energy revolution with premium residential and utility scale solar grids, government subsidies, and cost comparisons.',
      icon: <Sun className="w-10 h-10 text-neonGreen" />,
      link: '/ventures',
      color: 'from-neonGreen to-emerald-600',
      glow: 'shadow-neon-green',
      tag: 'Business & Solar'
    },
    {
      title: 'Shine Security',
      description: 'Premium operational defense including executive bodyguards, tactical armed details, heavy event security, and certified training assets.',
      icon: <Shield className="w-10 h-10 text-neonPurple" />,
      link: '/security',
      color: 'from-neonPurple to-pink-600',
      glow: 'shadow-neon-purple',
      tag: 'Tactical Defense'
    },
  ];

  return (
    <div className="relative w-full">
      {/* Visual cyber mesh background overlay */}
      <div className="absolute inset-0 cyber-grid -z-20 pointer-events-none opacity-40"></div>
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-6 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] radial-glow -z-10 pointer-events-none"></div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto text-center flex flex-col items-center gap-6"
        >
          {/* Neon Header Badge */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-neonCyan/30 bg-neonCyan/5 text-neonCyan font-orbitron text-[10px] uppercase tracking-widest text-glow-cyan"
          >
            <Zap className="w-3.5 h-3.5 animate-bounce" />
            Empowering Education, Business & Security
          </motion.div>

          {/* Futuristic Main Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-7xl font-orbitron font-black uppercase tracking-wider text-white"
          >
            SHINE{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neonCyan via-neonPurple to-neonPink">
              GROUP
            </span>
          </motion.h1>

          {/* Core Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-gray-300 max-w-2xl text-sm sm:text-lg leading-relaxed font-light"
          >
            A futuristic multi-sector conglomerate engineered to power your educational dreams, drive green energy solar transitions, and deploy premium tactical defense operations.
          </motion.p>

          {/* Action Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center mt-4">
            <a
              href="#divisions"
              className="flex items-center gap-2 px-8 py-3.5 rounded bg-gradient-to-r from-neonCyan to-neonPurple text-white font-orbitron text-xs tracking-wider uppercase font-semibold futuristic-btn shadow-neon-cyan hover:scale-105 transition-transform duration-300"
            >
              Initialize Operations
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#about"
              className="px-8 py-3.5 rounded border border-gray-700 hover:border-neonCyan text-gray-300 hover:text-white font-orbitron text-xs tracking-wider uppercase transition-all duration-300 bg-darkCanvas/40 hover:shadow-[0_0_15px_rgba(0,240,255,0.2)]"
            >
              Analyze Directive
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. THREE DIVISIONS CARD SECTION */}
      <section id="divisions" className="py-24 px-6 relative max-w-7xl mx-auto">
        <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] radial-glow -z-10 opacity-60"></div>
        
        <div className="flex flex-col items-center gap-3 text-center mb-16">
          <span className="font-orbitron text-xs text-neonPurple tracking-widest uppercase text-glow-purple">
            Operational Hub
          </span>
          <h2 className="text-3xl sm:text-4xl font-orbitron font-extrabold uppercase tracking-wide text-white">
            CHOOSE YOUR INTERFACE
          </h2>
          <div className="w-24 h-[2px] bg-gradient-to-r from-neonCyan to-neonPurple mt-2"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {divisionCards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, type: 'spring', stiffness: 100 }}
              whileHover={{ y: -8 }}
              className="relative rounded-lg overflow-hidden glass-card flex flex-col h-full border border-glassBorder hover:border-transparent group"
            >
              {/* Colored neon glowing top band on hover */}
              <div className={`absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r ${card.color} opacity-80 group-hover:opacity-100`}></div>
              
              <div className="p-8 flex-grow flex flex-col gap-6">
                {/* Tag & Icon Container */}
                <div className="flex justify-between items-start">
                  <span className="text-[9px] font-orbitron font-semibold text-gray-500 uppercase tracking-widest bg-white/5 border border-white/10 px-2.5 py-1 rounded">
                    {card.tag}
                  </span>
                  <div className={`p-3 rounded bg-white/5 border border-white/5 group-hover:scale-110 transition duration-300 group-hover:${card.glow}`}>
                    {card.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-3">
                  <h3 className="font-orbitron font-bold text-lg text-white group-hover:text-glow-cyan">
                    {card.title}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>

              {/* Card Footer Link */}
              <div className="px-8 pb-8 pt-2">
                <Link
                  to={card.link}
                  className={`flex items-center justify-center gap-2 py-3 rounded border border-gray-800 hover:border-none hover:bg-gradient-to-r ${card.color} text-gray-300 hover:text-white font-orbitron text-xs tracking-wider uppercase transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]`}
                >
                  Access Terminal
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. ABOUT SECTION */}
      <section id="about" className="py-24 px-6 border-t border-glassBorder bg-darkCanvas/40 backdrop-blur-sm relative">
        <div className="absolute bottom-10 left-10 w-[400px] h-[400px] radial-glow -z-10 opacity-40"></div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image/Aesthetic graphic placeholder */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 50 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full border border-neonCyan/25 flex items-center justify-center animate-spin-slow">
              <div className="w-64 h-64 rounded-full border border-neonPurple/25 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full border border-neonGreen/25 flex items-center justify-center">
                  <Cpu className="w-16 h-16 text-neonCyan animate-pulse-glow" />
                </div>
              </div>
            </div>
            
            {/* Overlay cyber floating points */}
            <div className="absolute top-10 left-1/4 w-3 h-3 rounded-full bg-neonCyan shadow-neon-cyan animate-bounce"></div>
            <div className="absolute bottom-16 right-12 w-4 h-4 rounded-full bg-neonPurple shadow-neon-purple animate-pulse"></div>
            <div className="absolute top-2/3 left-10 w-2.5 h-2.5 rounded-full bg-neonGreen shadow-neon-green"></div>
          </motion.div>

          {/* Narrative Content */}
          <div className="flex flex-col gap-6">
            <span className="font-orbitron text-xs text-neonCyan tracking-widest uppercase text-glow-cyan">
              Consolidated Core
            </span>
            <h2 className="text-3xl sm:text-4xl font-orbitron font-extrabold uppercase tracking-wide text-white">
              PIONEERING THE NEXT ERA
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              At **Shine Group**, we integrate multi-faceted industries under a unified operational strategy. By blending premium educational consultation, renewable business portals, and elite defense forces, we ensure our clients thrive securely in an ever-evolving global framework.
            </p>
            <p className="text-gray-400 text-xs leading-relaxed">
              Our mission rests upon precision, modernization, and sustainability. Whether navigating Ivy League university applications, deploying off-grid PV solar energy architectures, or shielding high-security physical corporate assets, Shine Group remains the standard of excellence.
            </p>

            {/* Micro stats counter */}
            <div className="grid grid-cols-3 gap-6 border-t border-glassBorder pt-6 mt-2">
              {[
                { count: '10K+', label: 'Successful Placements' },
                { count: '50MW+', label: 'Solar Power Deployed' },
                { count: '500+', label: 'Elite Security Officers' }
              ].map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="font-orbitron font-black text-lg sm:text-xl text-white text-glow-cyan">{stat.count}</span>
                  <span className="text-[9px] text-gray-500 font-orbitron uppercase tracking-wider">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </section>

      {/* 4. WHY CHOOSE US FEATURE MATRIX */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col items-center gap-3 text-center mb-16">
          <span className="font-orbitron text-xs text-neonGreen tracking-widest uppercase text-glow-green">
            Engineering Superiority
          </span>
          <h2 className="text-3xl sm:text-4xl font-orbitron font-extrabold uppercase tracking-wide text-white">
            WHY TRUST SHINE GROUP?
          </h2>
          <div className="w-24 h-[2px] bg-gradient-to-r from-neonGreen to-neonCyan mt-2"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <ShieldCheck className="w-6 h-6 text-neonGreen" />, title: 'Certified Compliance', desc: 'Operating under strict legal, administrative, and environmental licenses.' },
            { icon: <Zap className="w-6 h-6 text-neonCyan" />, title: 'Modern Framework', desc: 'Harnessing next-generation solar grid calculations and security methodologies.' },
            { icon: <Users className="w-6 h-6 text-neonPurple" />, title: 'Global Consultants', desc: 'Deploying networks of academic admissions officers and security operators.' },
            { icon: <Award className="w-6 h-6 text-neonPink" />, title: 'Premier Pedigree', desc: 'Winning multi-industry awards for solar system design and executive protection.' }
          ].map((item, idx) => (
            <div key={idx} className="glass-card p-6 flex flex-col gap-4 border border-glassBorder rounded-md">
              <div className="p-3 w-fit rounded bg-white/5 border border-white/5">
                {item.icon}
              </div>
              <h3 className="font-orbitron font-semibold text-sm text-white">{item.title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CONTACT CTA PANEL */}
      <section className="py-16 px-6 relative max-w-5xl mx-auto">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] radial-glow -z-10 opacity-70"></div>
        <div className="glass-card rounded-xl p-8 sm:p-12 border border-glassBorder flex flex-col lg:flex-row items-center justify-between gap-8 shadow-[0_15px_50px_rgba(0,0,0,0.6)]">
          <div className="flex flex-col gap-3 text-center lg:text-left">
            <h3 className="font-orbitron font-extrabold text-xl sm:text-2xl text-white">
              NEED IMMEDIATE ASSISTANCE?
            </h3>
            <p className="text-gray-400 text-xs max-w-lg leading-relaxed">
              Consult with our experts across any sector. Select the corresponding department portal to submit direct Mongoose database queries.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              to="/education"
              className="px-6 py-3 rounded text-center bg-darkCanvas/60 border border-neonCyan/40 hover:border-neonCyan text-white font-orbitron text-xs tracking-wider uppercase transition duration-300"
            >
              Study Admissions
            </Link>
            <Link
              to="/security"
              className="px-6 py-3 rounded text-center bg-gradient-to-r from-neonPurple to-pink-600 hover:scale-105 text-white font-orbitron text-xs tracking-wider uppercase transition duration-300 shadow-neon-purple"
            >
              Get Security Info
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
