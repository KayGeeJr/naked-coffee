/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
        display: ['Bebas Neue', 'Impact', 'sans-serif'],
      },
      colors: {
        stone: {
          50: '#fafaf8',
          100: '#f4f4f0',
          200: '#e8e8e2',
          300: '#d4d4cc',
        },
        emerald: {
          50: '#eef6ef',
          100: '#d4e9d6',
          200: '#a8cfad',
          300: '#6ba872',
          400: '#3d8a47',
          500: '#1e6b28',
          600: '#145520',
          700: '#0b4218',
          800: '#063510',
          900: '#042a0d',
        },
        brass: {
          50: '#faf6eb',
          100: '#f0e6c8',
          200: '#e4cf94',
          300: '#d4af37',
          400: '#c9a227',
          500: '#b8860b',
          600: '#9a6f09',
        },
        charcoal: {
          700: '#2a2a2a',
          800: '#1a1a1a',
          900: '#0f0f0f',
        },
      },
      backgroundImage: {
        'tile-pattern': `linear-gradient(135deg, rgba(255,255,255,0.04) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0.04) 75%, transparent 75%)`,
      },
      backgroundSize: {
        tile: '24px 24px',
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
