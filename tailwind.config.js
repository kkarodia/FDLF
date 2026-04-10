/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: '#bdb89cff',
        forest: '#272418ff',
        darkGreen: '#393a29ff',
        cream: '#F5F1E8',
        beige: '#D4C4B0',
        terracotta: '#f59fb2ff',
        charcoal: '#1C1C1C',
        black: '#0A0A0A',
      },
      fontFamily: {
        cormorant: ['Cormorant Garamond', 'serif'],
        jost: ['Jost', 'sans-serif'],
      },
      animation: {
        fadeInUp: 'fadeInUp 0.6s ease-out forwards',
        fadeInRight: 'fadeInRight 1s ease-out 0.3s backwards',
        fadeInLeft: 'fadeInLeft 0.6s ease-out forwards',
        float: 'float 3s ease-in-out infinite',
        slideIn: 'slideIn 0.3s ease-out',
        pageEnter: 'pageEnter 0.6s ease-out',
      },
      keyframes: {
        fadeInUp: {
          'from': {
            opacity: '0',
            transform: 'translateY(30px)',
          },
          'to': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        fadeInRight: {
          'from': {
            opacity: '0',
            transform: 'translateX(50px)',
          },
          'to': {
            opacity: '1',
            transform: 'translateX(0)',
          },
        },
        fadeInLeft: {
          'from': {
            opacity: '0',
            transform: 'translateX(-20px)',
          },
          'to': {
            opacity: '1',
            transform: 'translateX(0)',
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        slideIn: {
          'from': { width: '0' },
          'to': { width: '100%' },
        },
        pageEnter: {
          'from': {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          'to': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },
    },
  },
  plugins: [],
}