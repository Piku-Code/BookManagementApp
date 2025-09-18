/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pastelLavender: '#C8A2C8',
        pastelMint: '#AAF0D1',
        pastelPeach: '#FFDAB9',
        softBlue: '#A3CEF1',
        softPink: '#F7C6C7',
      },
      boxShadow: {
        soft: '0 4px 6px rgba(0, 0, 0, 0.1)',
        softLg: '0 10px 15px rgba(0, 0, 0, 0.1)',
      },
      animation: {
        pulseSlow: 'pulse 3s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
