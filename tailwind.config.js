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
          gold: "#f4b91a",
          goldHover: "#fbbf24",
          goldInk: "#854d0e",
          goldTint: "#fef9c3",
          navy: "#0c2d62",
          navyDeep: "#09224a",
          navyCard: "#12397a",
          charcoal: "#1e293b",
          slate: "#334155",
          text: "#475569",
          muted: "#64748b",
          line: "#e2e8f0",
          lightBg: "#f8fafc",
          cardBg: "#ffffff",
        }
      },
      fontFamily: {
        sans: ['var(--font-family-inter)', 'sans-serif'],
        display: ['var(--font-family-inter)', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'premium': '0 20px 40px -15px rgba(7, 21, 48, 0.12)',
        'premium-hover': '0 25px 50px -12px rgba(244, 185, 26, 0.25)',
        'dark-glow': '0 20px 50px -10px rgba(244, 185, 26, 0.2)',
        'card': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}