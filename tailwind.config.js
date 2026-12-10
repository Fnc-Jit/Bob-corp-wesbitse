/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "var(--brand-primary)",
          hover: "var(--brand-hover)",
          active: "var(--brand-active)",
          tint: "var(--brand-tint)",
          subtle: "var(--brand-subtle)",
        },
        kumo: {
          base: "var(--kumo-surface-base)",
          subtle: "var(--kumo-surface-subtle)",
          muted: "var(--kumo-surface-muted)",
          line: "var(--kumo-border-line)",
          lineStrong: "var(--kumo-border-strong)",
          default: "var(--kumo-text-default)",
          textMuted: "var(--kumo-text-muted)",
          textSubtle: "var(--kumo-text-subtle)",
          dark: "var(--kumo-dark-base)",
          darkElevated: "var(--kumo-dark-elevated)",
          darkLine: "var(--kumo-dark-line)",
        }
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
        mono: [
          'JetBrains Mono',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          '"Liberation Mono"',
          '"Courier New"',
          'monospace',
        ],
        display: [
          'Space Grotesk',
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
      boxShadow: {
        'kumo-card': '0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.03)',
        'kumo-hover': '0 4px 12px rgba(4, 120, 87, 0.08), 0 2px 4px rgba(0, 0, 0, 0.04)',
        'kumo-dropdown': '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.06)',
      },
      maxWidth: {
        'container': '1200px',
      }
    },
  },
  plugins: [],
}
