/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Tight"', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: 'var(--bg-base)',
        surface: 'var(--surface-card)',
        elevated: 'var(--surface-elevated)',
        accent: 'var(--accent)',
        'accent-hover': 'var(--accent-hover)',
        orange: 'var(--accent)',
        crimson: 'var(--glow-crimson)',
        cream: 'var(--text-primary)',
      },
      maxWidth: {
        editorial: '1440px',
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["dark"],
  },
}
