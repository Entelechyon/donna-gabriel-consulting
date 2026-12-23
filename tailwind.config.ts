import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand teal and orange come from Donna's logo. The darker steps
        // exist so text and buttons pass contrast on white.
        ink: '#0c2f2c',
        teal: { DEFAULT: '#1A9B8E', deep: '#0f7268', mist: '#e6f5f2' },
        orange: { DEFAULT: '#F7941D', soft: '#fff0dc' },
        pink: { DEFAULT: '#d6156c', soft: '#fde8f1' },
        line: '#d5e3e0',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        hand: ['var(--font-hand)', 'cursive'],
      },
      maxWidth: { page: '72rem' },
    },
  },
  plugins: [],
}
export default config
