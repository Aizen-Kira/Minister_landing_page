import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1B3A6B', light: '#2756A8', dark: '#122849' },
        accent: { DEFAULT: '#D4A017', light: '#E8B830', dark: '#A87C10' },
        surface: { DEFAULT: '#F5F5F0', card: '#FFFFFF', dark: '#0F1E35' },
        muted: '#6B7280',
        danger: '#DC2626',
        success: '#16A34A'
      },
      fontFamily: {
        sans: ['Lato', 'Noto Sans Tamil', 'Arial', 'sans-serif'],
        tamil: ['Noto Sans Tamil', 'Lato', 'Arial', 'sans-serif']
      },
      boxShadow: {
        minister: '0 24px 60px rgba(18, 40, 73, 0.18)'
      }
    }
  },
  plugins: []
};

export default config;
