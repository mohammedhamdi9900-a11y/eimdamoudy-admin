import type { Config } from 'tailwindcss'
export default {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { borderRadius: { '2xl': '1.25rem' } } },
  plugins: [],
} satisfies Config
