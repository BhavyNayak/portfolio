/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0a0a0b',
          900: '#0a0a0b',
          800: '#111113',
          700: '#17171a',
          600: '#1f1f23',
        },
        paper: {
          DEFAULT: '#efebe3',
          dim: '#a8a39a',
          mute: '#8f8a81',
        },
        gold: {
          DEFAULT: '#e8b64c',
          light: '#f7d98b',
          deep: '#a8771f',
        },
        line: 'rgba(239,235,227,0.10)',
        // Legacy tokens (Terminal / modal) mapped onto the new palette
        bg: { primary: '#0a0a0b', card: '#141416', cardHover: '#1b1b1e', subtle: '#111113' },
        border: { subtle: 'rgba(239,235,227,0.10)', hover: 'rgba(239,235,227,0.2)', accent: '#e8b64c' },
        accent: { blue: '#e8b64c', purple: '#b9a4ff', emerald: '#7ee0a8', cyan: '#7cd4e8', amber: '#e8b64c' },
        text: { primary: '#efebe3', secondary: '#a8a39a', muted: '#8f8a81' },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'Menlo', 'monospace'],
      },
      letterSpacing: { tightest: '-0.05em' },
      transitionTimingFunction: { expo: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'slide-up': 'slideUp 0.5s cubic-bezier(0.16,1,0.3,1) forwards',
        marquee: 'marquee 40s linear infinite',
        'spin-slow': 'spin 18s linear infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(24px)' }, '100%': { opacity: '1', transform: 'none' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
      },
    },
  },
  plugins: [],
};
