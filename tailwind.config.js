/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pure-white': '#FAFAFA',
        'light-gray': '#E5E5E5',
        'medium-gray': '#9CA3AF',
        'dark-gray': '#1F2937',
        'near-black': '#111827',
        'accent-blue': '#60A5FA',
      },
      fontFamily: {
        'heading': ['Inter', 'Manrope', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'signal': 'signal 3s ease-in-out infinite',
        'particle': 'particle 20s linear infinite',
        'typewriter': 'typewriter 4s steps(40) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        signal: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
        particle: {
          '0%': { transform: 'translate(0, 0)' },
          '25%': { transform: 'translate(20px, -20px)' },
          '50%': { transform: 'translate(-10px, 10px)' },
          '75%': { transform: 'translate(15px, 15px)' },
          '100%': { transform: 'translate(0, 0)' },
        },
        typewriter: {
          '0%, 100%': { width: '0' },
          '50%': { width: '100%' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(96, 165, 250, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(96, 165, 250, 0.6)' },
        },
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #FAFAFA 0%, #E5E5E5 100%)',
        'card-gradient': 'linear-gradient(180deg, #FFFFFF 0%, #F3F4F6 100%)',
        'neural-gradient': 'linear-gradient(90deg, #9CA3AF 0%, #60A5FA 50%, #9CA3AF 100%)',
      },
      boxShadow: {
        'card': '0 8px 32px rgba(31, 41, 55, 0.15)',
        'card-hover': '0 16px 48px rgba(31, 41, 55, 0.2)',
        'glow': '0 0 40px rgba(96, 165, 250, 0.3)',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
