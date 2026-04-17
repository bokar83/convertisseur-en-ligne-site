import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        nav: '#111827',
        'page-bg': '#f9fafb',
        'card-bg': '#ffffff',
        'card-border': '#e5e7eb',
        accent: '#2563eb',
        'text-1': '#111827',
        'text-2': '#6b7280',
      },
    },
  },
  plugins: [],
}

export default config
