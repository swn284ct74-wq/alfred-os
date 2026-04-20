/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        stark: {
          bg: '#060a0f',
          panel: 'rgba(0, 212, 255, 0.03)',
          border: 'rgba(0, 212, 255, 0.12)',
          accent: '#00d4ff',
          'accent-dim': 'rgba(0, 212, 255, 0.08)',
          'accent-glow': 'rgba(0, 212, 255, 0.3)',
          text: '#e8f4f8',
          secondary: '#5a7a8a',
          muted: '#2a3a4a',
          success: '#00ff88',
          danger: '#ff3366',
          warning: '#ffaa00',
        }
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'scan-line': 'scanLine 3s linear infinite',
        'fade-in': 'fadeIn 0.3s ease-out',
        'count-up': 'countUp 0.6s ease-out',
        'breathing': 'breathing 4s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        breathing: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(0, 212, 255, 0.2)' },
          '50%': { boxShadow: '0 0 24px rgba(0, 212, 255, 0.5)' },
        },
      },
    },
  },
  plugins: [],
}