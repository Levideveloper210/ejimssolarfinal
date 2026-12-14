/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#071226',
        blue: '#1565E0',
        silver: '#C9D1DC',
        amber: '#FFB81C',
      },
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        blue: '0 14px 40px rgba(21, 101, 224, .22)',
      },
    },
  },
  plugins: [],
}
