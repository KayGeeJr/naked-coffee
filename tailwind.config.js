/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      colors: {
        cream: {
          50: '#fdf8f0',
          100: '#faefd9',
          200: '#f4ddb0',
          300: '#ecc67f',
          400: '#e3a84d',
          500: '#d98c2a',
        },
        espresso: {
          50: '#f5f0eb',
          100: '#e8ddd2',
          200: '#d4bba0',
          300: '#b8936a',
          400: '#9a7045',
          500: '#7d5430',
          600: '#5c3a1e',
          700: '#3d2410',
          800: '#261508',
          900: '#140a03',
        },
        sage: {
          100: '#e8ede6',
          200: '#c9d4c5',
          300: '#a3b39d',
          400: '#7a8f73',
          500: '#566b4e',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease forwards',
        'fade-in': 'fadeIn 1s ease forwards',
        'slide-right': 'slideRight 0.8s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(30px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideRight: {
          '0%': { opacity: 0, transform: 'translateX(-30px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
