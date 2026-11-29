/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        // Basliklar, logo ve menu `font-bricolage` kullaniyor; tanim olmadigi icin
        // sinif hicbir sey yapmiyor ve her sey Inter ile ciziliyordu.
        bricolage: ['"Bricolage Grotesque"', 'Inter', 'sans-serif'],
      },
      colors: {
        background: '#050505',
        surface: {
          DEFAULT: '#121212',
          border: '#27272a'
        },
        primary: {
          DEFAULT: '#ea580c', // Orange-600
          glow: 'rgba(234, 88, 12, 0.4)'
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}