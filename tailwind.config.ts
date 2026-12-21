import type { Config } from 'tailwindcss';
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: { colors: { brand: { DEFAULT: '#C8102E', dark: '#9E0C24', light: '#FDECEF' } } } },
  plugins: [],
} satisfies Config;
