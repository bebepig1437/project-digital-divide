/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette (from the logo)
        brand: {
          navy: '#2D556E',
          navyDeep: '#1F3F52',
          accent: '#4DB7A9',
          accentSoft: '#67C9BD',
          slate: '#1A5C75',
          teal: '#278693',
          cyan: '#46C0A9',
          white: '#FFFFFF',
          pale: '#A3E8DE',
        },
        navy: {
          DEFAULT: '#1A5C75',
          50: '#F0F8FA',
          100: '#E0F1F4',
          700: '#226D87',
          800: '#1A5C75',
          900: '#134659',
          950: '#0C2D3A',
        },
        teal: {
          DEFAULT: '#278693',
          300: '#A3E8DE',
          400: '#46C0A9',
          500: '#278693',
          600: '#1F6F7A',
          700: '#17565F',
        },
        pale: '#A3E8DE',

        // Semantic tokens backed by CSS variables that swap under `html.dark`.
        canvas: 'rgb(var(--c-canvas) / <alpha-value>)',
        wash: 'rgb(var(--c-wash) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        raised: 'rgb(var(--c-raised) / <alpha-value>)',
        heading: 'rgb(var(--c-heading) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        content: '76rem',
      },
    },
  },
  plugins: [],
}
