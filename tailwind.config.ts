import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Senna Beds Brand Palette (from logo)
        navy: {
          DEFAULT: '#1B2D4F',
          50: '#E8ECF3',
          100: '#C7D1E3',
          200: '#9AACC8',
          300: '#6D87AD',
          400: '#4A6592',
          500: '#1B2D4F',
          600: '#162541',
          700: '#111D33',
          800: '#0C1526',
          900: '#070D18',
        },
        gold: {
          DEFAULT: '#C9A96E',
          50: '#FAF5EC',
          100: '#F0E4CA',
          200: '#E4CDA0',
          300: '#D8B676',
          400: '#C9A96E',
          500: '#B8913A',
          600: '#9A7A30',
          700: '#7C6226',
          800: '#5E4A1C',
          900: '#403212',
        },
        cream: {
          DEFAULT: '#F8F6F2',
          100: '#FFFFFF',
          200: '#F8F6F2',
          300: '#F0EDE6',
          400: '#E5E1DA',
          500: '#D4CFC6',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-md': ['2.5rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-sm': ['1.875rem', { lineHeight: '1.25' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      boxShadow: {
        'card': '0 2px 8px rgba(27, 45, 79, 0.08)',
        'card-hover': '0 8px 24px rgba(27, 45, 79, 0.16)',
        'cta': '0 4px 16px rgba(201, 169, 110, 0.4)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.4s ease-out forwards',
        'slide-in-right': 'slideInRight 0.3s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
