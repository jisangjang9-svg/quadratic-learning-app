/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Pretendard', 'Inter', 'system-ui', 'sans-serif']
      },
      colors: {
        ink: '#1f2937',
        mint: '#2fbf9f',
        coral: '#f97367',
        skyglass: '#eef8ff'
      },
      boxShadow: {
        soft: '0 18px 60px rgba(31, 41, 55, 0.10)'
      }
    }
  },
  plugins: []
};
