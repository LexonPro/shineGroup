/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brandNavy: '#0F1A3C',
        brandNavyLight: '#1B2A4A',
        brandNavyDark: '#070B18',
        brandGold: '#C5A880',
        brandGoldLight: '#E2D4C0',
        charcoal: '#1E293B',
        slateGray: '#64748B',
        offWhite: '#F8FAFC',
        glassBg: 'rgba(15, 26, 60, 0.45)',
        glassBorder: 'rgba(255, 255, 255, 0.08)'
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(0, 0, 0, 0.08)',
        'premium-hover': '0 20px 40px -15px rgba(0, 0, 0, 0.15)',
        'gold-glow': '0 4px 20px rgba(197, 168, 128, 0.25)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s infinite ease-in-out',
        'float-slow': 'floatSlow 6s infinite ease-in-out',
        'rotate-slow': 'rotateSlow 12s infinite linear',
        'glow-breath': 'glowBreath 4s infinite ease-in-out',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { transform: 'scale(1)', filter: 'drop-shadow(0 0 8px rgba(0, 240, 255, 0.5))' },
          '50%': { transform: 'scale(1.02)', filter: 'drop-shadow(0 0 18px rgba(0, 240, 255, 0.8))' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(2deg)' },
        },
        rotateSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        glowBreath: {
          '0%, 100%': { opacity: 0.3, filter: 'brightness(0.8)' },
          '50%': { opacity: 0.8, filter: 'brightness(1.3)' },
        }
      }
    },
  },
  plugins: [],
}
