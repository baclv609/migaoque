/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
  ],
  theme: {
    extend: {
      colors: {
        rice: {
          50: '#FDFCFA',
          100: '#FAF8F5',
          200: '#F5F2ED',
          300: '#EDE8E0',
          400: '#E5DED3',
          500: '#DDD4C6',
        },
        earth: {
          50: '#F5F1ED',
          100: '#E8DFD5',
          200: '#D4C2AD',
          300: '#B89B7A',
          400: '#9D7A54',
          500: '#8B6F47',
          600: '#6B5436',
          700: '#4A3A25',
        },
        straw: {
          50: '#FFFBF0',
          100: '#FFF5D6',
          200: '#FFECAD',
          300: '#FFE285',
          400: '#FFD75C',
          500: '#F5C842',
          600: '#D4A82E',
        },
        leaf: {
          50: '#F2F7F2',
          100: '#E1EDE1',
          200: '#C5DBC5',
          300: '#A3C9A3',
          400: '#7FB37F',
          500: '#5A9B5A',
          600: '#4A7F4A',
        }
      },
      fontFamily: {
        serif: ['"Crimson Text"', '"Noto Serif"', '"Merriweather"', 'serif'],
        sans: ['Inter', 'sans-serif'],
        hand: ['"Dancing Script"', 'cursive'],
      },
      fontSize: {
        'display': ['4rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'hero': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      animation: {
        'fade-in': 'fadeIn 1.2s ease-out forwards',
        'slide-up': 'slideUp 1s ease-out forwards',
        'scale-x': 'scaleX 1.5s ease-out forwards',
        'quote-reveal': 'fadeIn 1s ease-out 0.2s forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleX: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        }
      },
      transitionDuration: {
        '400': '400ms',
        '800': '800ms',
        '1200': '1200ms',
        '2000': '2000ms',
      }
    },
  },
  plugins: [],
}
