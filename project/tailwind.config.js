/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: {
          50: '#fdf2f4',
          100: '#fce7ea',
          200: '#f8d0d6',
          300: '#f2aab5',
          400: '#e87688',
          500: '#d94d63',
          600: '#c43050',
          700: '#a52244',
          800: '#8b1e3c',
          900: '#771d39',
          DEFAULT: '#8B0000',
          dark: '#6b0000',
          light: '#a01020',
        },
        gold: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#C9A84C',
          600: '#b8930a',
          700: '#9a7a08',
          800: '#7c630a',
          900: '#64500d',
          DEFAULT: '#C9A84C',
          light: '#e0c06a',
          dark: '#a8893a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'Cambria', 'serif'],
      },
    },
  },
  plugins: [],
};
