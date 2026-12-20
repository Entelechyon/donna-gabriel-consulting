import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        mist: '#F2F8F7',
        primary: {
          DEFAULT: '#1A9B8E',
          dark: '#10635B',
        },
        accent: {
          DEFAULT: '#F7941D',
          dark: '#A34E00',
        },
        gray: {
          light: '#F5F5F5',
          DEFAULT: '#2C2C2C',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
