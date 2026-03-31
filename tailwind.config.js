/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./*.html",
    "./js/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1B3322',
        accent: '#234B20',
        'accent-light': '#3D6B39',
        'accent-vibrant': '#4CAF50',
        'heritage-brown': '#2D1E12',
        'bg-sage': '#F1F4F1',
        'bg-base': '#F8FAF8',
        'text-muted': '#5C6F61',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
        shrine: '28px',
      },
      boxShadow: {
        shrine: '0 10px 40px rgba(27, 51, 34, 0.06)',
        'shrine-lg': '0 30px 60px rgba(27, 51, 34, 0.10)',
        'shrine-xl': '0 40px 100px rgba(0, 0, 0, 0.35)',
      },
      backdropBlur: {
        shrine: '28px',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(25px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        bounce_subtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(8px)' },
        },
        countUp: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        cardEntrance: {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'float': 'float 6s ease-in-out infinite',
        'bounce-subtle': 'bounce_subtle 2s ease-in-out infinite',
        'card-entrance': 'cardEntrance 1.2s cubic-bezier(0.2, 1, 0.3, 1) forwards',
      },
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
}
