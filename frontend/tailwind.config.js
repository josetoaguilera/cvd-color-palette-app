/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cvd-blue': '#0173b2',
        'cvd-orange': '#de8f05',
        'cvd-purple': '#cc79a7',
        'cvd-green': '#009e73',
      },
      animation: {
        'spin-slow': 'spin 1s linear infinite',
      }
    },
  },
  plugins: [],
}
