/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#03001e',
        darkCanvas: '#050515',
        neonCyan: '#00f0ff',
        neonPurple: '#bd00ff',
        neonGreen: '#00ff66',
        neonPink: '#ff007f',
        glassBg: 'rgba(5, 5, 25, 0.4)',
        glassBorder: 'rgba(255, 255, 255, 0.08)'
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'neon-cyan': '0 0 10px rgba(0, 240, 255, 0.5), 0 0 25px rgba(0, 240, 255, 0.2)',
        'neon-purple': '0 0 10px rgba(189, 0, 255, 0.5), 0 0 25px rgba(189, 0, 255, 0.2)',
        'neon-green': '0 0 10px rgba(0, 255, 102, 0.5), 0 0 25px rgba(0, 255, 102, 0.2)',
        'neon-inset': 'inset 0 0 15px rgba(0, 240, 255, 0.15)',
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
