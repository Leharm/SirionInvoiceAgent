/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sirion-teal': '#1da8a4',
        'sirion-teal-soft': '#6bc7c4',
        'sirion-dark': '#062c37',
        'sirion-bg': '#eef3f6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

