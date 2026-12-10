/** @type {import('tailwindcss').Config} */
// Chaque couleur lit une variable CSS définie dans src/index.css (clair et sombre).
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: v('night'), panel: v('panel'), line: v('line'), fg: v('fg'),
        electric: v('electric'), violet: v('violet'), mist: v('mist'),
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
