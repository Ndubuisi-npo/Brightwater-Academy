/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#EEF5F0',
          100: '#D7E7DC',
          200: '#AECFB9',
          300: '#7FB292',
          400: '#4F9370',
          500: '#2E7A55',
          600: '#1F6144',
          700: '#194C36',
          800: '#123526',
          900: '#0C2419',
          950: '#071510'
        },
        brass: {
          50: '#FBF5E7',
          100: '#F5E7C4',
          200: '#EBD094',
          300: '#DFB65F',
          400: '#CE9C36',
          500: '#B4832A',
          600: '#8F6621',
          700: '#6B4C19'
        },
        clay: {
          400: '#C7654A',
          500: '#B44B2F',
          600: '#8F3A23'
        },
        paper: '#FCFAF4',
        cream: '#F4EEE1'
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      letterSpacing: {
        widest2: '0.22em'
      },
      maxWidth: {
        '8xl': '90rem'
      }
    }
  },
  plugins: []
}
