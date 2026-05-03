/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
    },
    extend: {
      colors: {
        accent: '#3FBFB5',
        dark: '#4A4A4A',
        light: '#F5F5F5',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #2FA6A6 0%, #1F8F8F 100%)',
      },
    },
  },
  plugins: [],
}
