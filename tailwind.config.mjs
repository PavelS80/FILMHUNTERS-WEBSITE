/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0b0a08',
          900: '#14120e',
          800: '#1d1b15',
          700: '#27241d',
          600: '#332f25',
          500: '#48433a',
        },
        bone: {
          50: '#f1ebd9',
          100: '#e6dec4',
          200: '#d4c89e',
        },
        ember: {
          400: '#c4a26a',
          500: '#a78845',
          600: '#7e6730',
          700: '#5a4920',
        },
        flame: {
          500: '#6b2e1f',
          600: '#4d1f14',
        },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', '"IBM Plex Sans KR"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', '"IBM Plex Serif"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        ultratight: '-0.04em',
        widerplus: '0.18em',
      },
      fontSize: {
        'display-xs': ['2.25rem', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'display-sm': ['3rem', { lineHeight: '1.02', letterSpacing: '-0.035em' }],
        'display-md': ['4.5rem', { lineHeight: '1.0', letterSpacing: '-0.04em' }],
        'display-lg': ['6rem', { lineHeight: '0.95', letterSpacing: '-0.045em' }],
        'display-xl': ['8rem', { lineHeight: '0.9', letterSpacing: '-0.05em' }],
      },
      backgroundImage: {
        'grain': "url('/grain.svg')",
        'noise': "url('/noise.svg')",
        'radial-fade': 'radial-gradient(circle at 50% 0%, rgba(192,139,61,0.10) 0%, rgba(7,7,7,0) 60%)',
        'frame-gradient': 'linear-gradient(180deg, rgba(7,7,7,0) 0%, rgba(7,7,7,0.4) 50%, rgba(7,7,7,0.95) 100%)',
      },
      animation: {
        'grain': 'grain 8s steps(10) infinite',
        'marquee': 'marquee 60s linear infinite',
        'fade-up': 'fade-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'reveal': 'reveal 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
      },
      keyframes: {
        grain: {
          '0%, 100%': { transform: 'translate(0,0)' },
          '10%': { transform: 'translate(-5%,-5%)' },
          '20%': { transform: 'translate(-10%,5%)' },
          '30%': { transform: 'translate(5%,-10%)' },
          '40%': { transform: 'translate(-5%,15%)' },
          '50%': { transform: 'translate(-10%,5%)' },
          '60%': { transform: 'translate(15%,0)' },
          '70%': { transform: 'translate(0,10%)' },
          '80%': { transform: 'translate(-15%,0)' },
          '90%': { transform: 'translate(10%,5%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        reveal: {
          '0%': { opacity: '0', clipPath: 'inset(0 100% 0 0)' },
          '100%': { opacity: '1', clipPath: 'inset(0 0 0 0)' },
        },
      },
    },
  },
  plugins: [],
};
