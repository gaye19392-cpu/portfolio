import type { Config } from 'tailwindcss';

/**
 * Design tokens — miroir de src/styles/tokens.css.
 * Les valeurs proviennent du design Figma (voir FIGMA.md pour la resynchronisation).
 * Les couleurs référencent les variables CSS afin qu'un seul fichier fasse foi.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: 'rgb(var(--color-brand) / <alpha-value>)', // #FF9F1C
          dark: 'rgb(var(--color-brand-dark) / <alpha-value>)', // #C2410C
          deep: 'rgb(var(--color-brand-deep) / <alpha-value>)', // #3B1405
        },
        ink: 'rgb(var(--color-ink) / <alpha-value>)', // #2A0E02
        card: 'rgb(var(--color-card) / <alpha-value>)', // #F4F4F5
      },
      fontFamily: {
        display: ['Anton', '"Bebas Neue"', 'Impact', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        card: 'var(--radius-card)', // 16px
        panel: 'var(--radius-panel)', // 24px
        hero: 'var(--radius-hero)', // 32px
      },
      boxShadow: {
        soft: 'var(--shadow-soft)',
        lift: 'var(--shadow-lift)',
        glow: 'var(--shadow-glow)',
        'glow-lg': 'var(--shadow-glow-lg)',
      },
      spacing: {
        section: 'var(--space-section)',
        gutter: 'var(--space-gutter)',
      },
      maxWidth: {
        container: 'var(--container-max)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(145deg, #C2410C 0%, #7A2A08 55%, #3B1405 100%)',
      },
    },
  },
  plugins: [],
} satisfies Config;
