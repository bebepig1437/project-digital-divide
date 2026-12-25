/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Core brand colors (from the logo).
        brand: {
          slate: 'rgb(from var(--brand-slate) r g b / <alpha-value>)',
          'slate-hover': 'rgb(from var(--brand-slate-hover) r g b / <alpha-value>)',
          teal: 'rgb(from var(--brand-teal) r g b / <alpha-value>)',
          mid: 'rgb(from var(--brand-mid) r g b / <alpha-value>)',
          cyan: 'rgb(from var(--brand-cyan) r g b / <alpha-value>)',
        },
        // Bold band colors; the values swap under `html.dark`.
        band: {
          DEFAULT: 'rgb(from var(--band-dark-bg) r g b / <alpha-value>)',
          text: 'rgb(from var(--band-dark-text) r g b / <alpha-value>)',
          muted: 'rgb(from var(--band-dark-muted) r g b / <alpha-value>)',
        },
        // Semantic tokens backed by CSS variables that swap under `html.dark`.
        canvas: 'rgb(from var(--bg) r g b / <alpha-value>)',
        wash: 'rgb(from var(--bg-alt) r g b / <alpha-value>)',
        surface: 'rgb(from var(--surface) r g b / <alpha-value>)',
        heading: 'rgb(from var(--text) r g b / <alpha-value>)',
        line: 'rgb(from var(--border) r g b / <alpha-value>)',
        ink: 'rgb(from var(--text-muted) r g b / <alpha-value>)',
        muted: 'rgb(from var(--text-subtle) r g b / <alpha-value>)',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        sans: ['var(--font-sans)'],
        mono: ['var(--font-sans)'],
      },
      maxWidth: {
        content: '76rem',
      },
    },
  },
  plugins: [],
}
