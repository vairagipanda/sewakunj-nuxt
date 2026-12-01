/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F2EDE4',
          light: '#F7F3EB',
          dark: '#E6DFD1',
        },
        forest: {
          DEFAULT: '#1F2B24',
          deep: '#151E19',
          soft: '#314137',
        },
        terracotta: {
          DEFAULT: '#C46D45',
          dark: '#A85632',
          light: '#D88964',
        },
        moss: {
          DEFAULT: '#737A5D',
          light: '#8B9273',
          dark: '#5B6148',
        },
        ink: {
          DEFAULT: '#1F2B24',
          muted: '#5A625A',
          subtle: '#7D847B',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        script: ['"Caveat"', 'cursive'],
      },
    },
  },
  plugins: [],
}
