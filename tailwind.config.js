/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontSize: {
        xs: ['0.8125rem', { lineHeight: '1.4' }],
      },
      colors: {
        ink: '#17313C',
        paper: '#F5F8F7',
        teal: '#167C78',
        amber: '#D88A32',
      },
      fontFamily: {
        sans: ['DM Sans Variable', 'sans-serif'],
        display: ['Manrope Variable', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
