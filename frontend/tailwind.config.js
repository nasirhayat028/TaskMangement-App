/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#F6F3ED',
        accent: '#C2CBD3',
        primary: '#313851',
      },
    },
  },
  plugins: [],
}

