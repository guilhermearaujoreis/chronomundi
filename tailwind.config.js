/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0b1120',
          900: '#0f172a',
          800: '#162032',
          700: '#1e293b',
          border: '#2a3852',
        },
        royal: {
          900: '#1e3a8a',
          600: '#2563eb',
          500: '#3b82f6',
        },
        brand: {
          lime: '#84cc16',
          emerald: '#22c55e',
          purple: '#7c3aed',
          amber: '#f59e0b',
          orange: '#ea580c',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
