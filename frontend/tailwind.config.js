/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#020617',
        surface: '#0F172A',
        surfaceHighlight: '#1E293B',
        primary: '#06B6D4',
        primaryGlow: '#22D3EE',
        secondary: '#6366F1',
        textMain: '#F8FAFC',
        textMuted: '#94A3B8',
        success: '#10B981',
        error: '#EF4444',
      },
      fontFamily: {
        unbounded: ['Unbounded', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 30px -10px rgba(6, 182, 212, 0.3)' },
          '50%': { boxShadow: '0 0 60px 0px rgba(6, 182, 212, 0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}