import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0f7f4',
          100: '#dcede5',
          200: '#bbd9cb',
          300: '#8dbfab',
          400: '#5a9e87',
          500: '#3a806c',
          600: '#2d6a58',
          700: '#265548',
          800: '#1a4a3a',
          900: '#0f2f2f',
          950: '#071a1a',
        },
        sage: {
          50: '#f6f7f4',
          100: '#e8ebe3',
          200: '#d1d8c7',
          300: '#b0be9f',
          400: '#8c9f77',
          500: '#6f8459',
          600: '#576947',
          700: '#455239',
          800: '#394330',
          900: '#313929',
        },
        cream: {
          50: '#fafaf7',
          100: '#f5f5f0',
          200: '#ececdf',
          300: '#ddddc8',
          400: '#c8c8a8',
          500: '#b0b08a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }],
        '10xl': ['10rem', { lineHeight: '0.9' }],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 2px 20px rgba(0,0,0,0.06)',
        card: '0 4px 30px rgba(0,0,0,0.08)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.14)',
        botanical: '0 20px 60px rgba(15,47,47,0.15)',
      },
      backgroundImage: {
        'gradient-forest': 'linear-gradient(135deg, #0f2f2f 0%, #1a4a3a 50%, #2d6a4f 100%)',
        'gradient-sage': 'linear-gradient(135deg, #1a4a3a 0%, #265548 100%)',
        'gradient-card': 'linear-gradient(to top, rgba(15,47,47,0.92) 0%, rgba(15,47,47,0.4) 60%, transparent 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'scale-in': 'scaleIn 0.3s ease-out forwards',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
} satisfies Config
