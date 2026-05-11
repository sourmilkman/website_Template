/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b0b0b',
        panel: '#11100e',
        line: 'rgba(190, 157, 96, 0.28)',
        gold: '#b08a4a',
        'gold-soft': '#d6bd81',
        chalk: '#f5f0e6',
        muted: '#a8a097'
      },
      fontFamily: {
        serif: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        luxury: '0 22px 80px rgba(0,0,0,.55)',
        gold: '0 18px 52px rgba(176,138,74,.12)'
      }
    }
  },
  plugins: []
};
