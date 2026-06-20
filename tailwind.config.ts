import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        ink: '#08111f',
        paper: '#edf6ff',
        muted: '#91a9c7',
        soft: '#bfd7ff',
        rule: '#214366',
        accent: '#67b7ff',
        panel: '#0d1b2f'
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif'
        ]
      },
      boxShadow: {
        image: '0 22px 60px rgba(3, 10, 24, 0.42)'
      }
    }
  },
  plugins: []
} satisfies Config;
