/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
    "./src/app/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        gunmetal: {
          DEFAULT: '#1f2429',
          light: '#2c3238',
          dark: '#161a1f',
        },
        neon: '#39ff14',
      },
      fontFamily: {
        display: ['Space Grotesk', 'Inter', 'Segoe UI', 'sans-serif'],
      },
      animation: {
        jiggle: 'jiggle 1.8s ease-in-out infinite',
      },
      keyframes: {
        jiggle: {
          '0%, 100%': { transform: 'rotate(0deg) scale(1)' },
          '30%': { transform: 'rotate(-1.5deg) scale(1.01)' },
          '60%': { transform: 'rotate(1.8deg) scale(1.015)' },
        },
      },
      boxShadow: {
        card: '0 25px 45px rgba(0,0,0,0.65)',
        accent: '0 0 12px rgba(57,255,20,0.75)',
      },
    },
  },
  plugins: [],
};
