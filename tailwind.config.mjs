/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        bgDark: '#0A0E17',
        electricBlue: '#0066FF',
        gold: '#FFD700',
      },
    },
  },
  plugins: [],
}
