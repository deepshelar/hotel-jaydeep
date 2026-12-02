/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        beer: {
          light: '#FDE047',
          gold: '#F59E0B',
          amber: '#D97706',
          dark: '#B45309',
          deep: '#78350F',
          foam: '#FEF3C7',
          head: '#FFFBEB'
        },
        lounge: {
          900: '#0F0E17',
          800: '#16161E',
          700: '#1F1E2E',
          600: '#2A283E',
          gold: '#E5A93C'
        }
      },
      animation: {
        'bubble': 'floatUp 3s infinite linear',
        'pulse-subtle': 'pulseSubtle 2s infinite ease-in-out',
        'shimmer': 'shimmer 2s infinite linear'
      },
      keyframes: {
        floatUp: {
          '0%': { transform: 'translateY(100%) scale(0.6)', opacity: '0' },
          '30%': { opacity: '0.8' },
          '100%': { transform: 'translateY(-20%) scale(1.1)', opacity: '0' }
        },
        pulseSubtle: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.03)', opacity: '0.9' }
        }
      }
    },
  },
  plugins: [],
}
