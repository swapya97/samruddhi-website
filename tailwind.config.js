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
          gold: "#56b81c",
          goldHover: "#66cc28",
          goldInk: "#2d6a0b",
          goldTint: "#eef9e7",
          navy: "#1e2428",
          navyDeep: "#13171a",
          navyCard: "#283036",
          charcoal: "#2f3538",
          slate: "#3f464b",
          text: "#3f464b",
          muted: "#646b70",
          line: "#e4e7e5",
          lightBg: "#f6f8f7",
          cardBg: "#ffffff",
        }
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Poppins', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'premium': '0 20px 40px -15px rgba(19, 23, 26, 0.08)',
        'premium-hover': '0 25px 50px -12px rgba(86, 184, 28, 0.22)',
        'dark-glow': '0 20px 50px -10px rgba(86, 184, 28, 0.18)',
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