export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Figtree', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'Figtree', 'sans-serif'],
      },
      colors: {
        brand: { DEFAULT: '#0F5E5A', dark: '#0A4441', soft: '#DCEFEA', light: '#5FC2B6' },
        paper: '#F2F5F2',
        line: '#DFE6E2',
        ink: '#18302D',
        mute: '#5A6B68',
        night: { DEFAULT: '#121C1B', card: '#1A2827', line: '#2A3C3A' },
      },
    },
  },
};
