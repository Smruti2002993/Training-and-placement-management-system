/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E6EAF4',
          100: '#C3CBDF',
          200: '#9AA9C8',
          300: '#7183B0',
          400: '#4C639F',
          500: '#1E3A8A', // primary
          600: '#1A3278',
          700: '#152862',
          800: '#112051',
          900: '#0C1A3E',
        },
        secondary: {
          50: '#E6F6F5',
          100: '#C3E8E5',
          200: '#9AD8D3',
          300: '#6FC6C0',
          400: '#49B5AD',
          500: '#0D9488', // secondary
          600: '#0B867B',
          700: '#0A746B',
          800: '#08625C',
          900: '#064E49',
        },
        accent: {
          50: '#FEF5E7',
          100: '#FCE5C2',
          200: '#FAD59A',
          300: '#F8C272',
          400: '#F7B24F',
          500: '#F59E0B', // accent
          600: '#D88B09',
          700: '#BA7708',
          800: '#9D6307',
          900: '#7D4F05',
        },
        success: {
          100: '#DCFCE7',
          500: '#22C55E',
          900: '#14532D',
        },
        warning: {
          100: '#FEF3C7',
          500: '#F59E0B',
          900: '#78350F',
        },
        error: {
          100: '#FEE2E2',
          500: '#EF4444',
          900: '#7F1D1D',
        },
        neutral: {
          50: '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#6B7280',
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 8px 0 rgba(0, 0, 0, 0.08)',
        'card-hover': '0 8px 16px 0 rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
};