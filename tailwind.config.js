/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'ocean-dark': '#020617',
        'deep-sea': '#071A2D',
        'ship-wood': '#3B2414',
        'parchment': '#F5E6C8',
        'gold': '#FACC15',
        'old-bronze': '#B45309',
        'moonlight': '#CBD5E1',
        'sea-teal': '#2DD4BF',
        'muted': '#94A3B8',
      },
      fontFamily: {
        'cinzel': ['Cinzel', 'serif'],
        'crimson': ['Crimson Pro', 'serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        'wave': 'waveMove 8s linear infinite',
        'anchor': 'anchorBounce 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(250, 204, 21, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(250, 204, 21, 0.6)' },
        },
        anchorBounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'ocean-gradient': 'linear-gradient(180deg, #020617 0%, #071A2D 50%, #020617 100%)',
        'gold-gradient': 'linear-gradient(135deg, #FACC15, #D97706, #FACC15)',
        'parchment-texture': "linear-gradient(135deg, rgba(59,36,20,0.4) 0%, rgba(7,26,45,0.6) 100%)",
      },
      boxShadow: {
        'gold': '0 0 20px rgba(250, 204, 21, 0.3), 0 0 60px rgba(250, 204, 21, 0.1)',
        'gold-lg': '0 0 40px rgba(250, 204, 21, 0.4), 0 0 80px rgba(250, 204, 21, 0.2)',
        'teal': '0 0 20px rgba(45, 212, 191, 0.3)',
        'inner-gold': 'inset 0 0 20px rgba(250, 204, 21, 0.05)',
      },
    },
  },
  plugins: [],
}
