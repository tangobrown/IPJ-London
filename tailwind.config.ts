import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,mdx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
    './mdx-components.tsx',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#1d211e',
        green: {
          500: '#6f8f73',
          600: '#5f7f63',
          nav: '#7a9a7e',
          script: '#3f5e44',
          band: '#415d43',
        },
        forest: '#2b4a2e',
        footer: {
          DEFAULT: '#181e19',
          rule: '#3a403b',
          muted: '#8f978f',
        },
        grey: {
          50: '#f4f4f4',
          100: '#eef0ee',
          200: '#e9ebe9',
        },
        'input-border': '#c9cdc9',
        label: '#5a615b',
        required: '#c0392b',
      },
      fontFamily: {
        // Barlow — body, nav, labels, buttons
        sans: ['var(--font-barlow)', 'system-ui', 'sans-serif'],
        // Athelas — headings, footer headings, "Any questions?"
        serif: ['var(--font-athelas)', 'Georgia', 'serif'],
        // MetroScript — accent word inside some H1s
        script: ['var(--font-metroscript)', 'cursive'],
      },
      maxWidth: {
        site: '1360px',
        narrow: '1210px',
      },
      boxShadow: {
        header: '0 1px 10px rgba(0,0,0,.04)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      transitionDuration: {
        '600': '600ms',
        '900': '900ms',
      },
    },
  },
  plugins: [],
}

export default config
