import type { Config } from "tailwindcss";

const withAlpha = (variable: string) => `rgb(var(${variable}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-site)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display-site)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif-site)', 'Georgia', 'serif'],
      },
      colors: {
        primary: withAlpha('--color-primary-rgb'),
        "primary-hover": withAlpha('--color-primary-hover-rgb'),
        "primary-dark": withAlpha('--color-primary-dark-rgb'),
        "primary-deep": withAlpha('--color-primary-deep-rgb'),
        "bg-main": withAlpha('--color-bg-main-rgb'),
        "bg-soft": withAlpha('--color-bg-soft-rgb'),
        "bg-dark": withAlpha('--color-bg-dark-rgb'),
        "bg-deeper": withAlpha('--color-bg-deeper-rgb'),
        "dark-border": withAlpha('--color-dark-border-rgb'),
        heading: withAlpha('--color-heading-rgb'),
        ink: withAlpha('--color-ink-rgb'),
        "ink-muted": withAlpha('--color-ink-muted-rgb'),
        text: withAlpha('--color-text-rgb'),
        "text-muted": withAlpha('--color-text-muted-rgb'),
        border: withAlpha('--color-border-rgb'),
        "border-warm": withAlpha('--color-border-warm-rgb'),
        "border-strong": withAlpha('--color-border-strong-rgb'),
        danger: withAlpha('--color-danger-rgb'),
      },
    },
  },
  plugins: [],
};
export default config;
