import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        retail: {
          blue: '#2563EB',
          blueDark: '#1D4ED8',
          blueLight: '#3B82F6',
        },
        offer: {
          orange: '#F97316',
          orangeDark: '#EA580C',
        },
        navy: '#0F172A',
        success: '#22C55E',
        mist: '#F8FAFC',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,23,42,.06), 0 8px 24px -12px rgba(15,23,42,.18)',
        lift: '0 12px 40px -12px rgba(37,99,235,.35)',
        glow: '0 0 0 1px rgba(37,99,235,.12), 0 18px 50px -20px rgba(37,99,235,.5)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(90deg, #2563EB 0%, #F97316 100%)',
        'brand-gradient-soft':
          'linear-gradient(135deg, rgba(37,99,235,.12) 0%, rgba(249,115,22,.12) 100%)',
        'navy-gradient': 'linear-gradient(135deg, #0F172A 0%, #1E293B 55%, #1D4ED8 140%)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-500px 0' },
          '100%': { backgroundPosition: '500px 0' },
        },
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(.9)', opacity: '.7' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'marquee-slow': 'marquee 55s linear infinite',
        shimmer: 'shimmer 2.2s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        pulseRing: 'pulseRing 2.4s cubic-bezier(.23,1,.32,1) infinite',
      },
    },
  },
  plugins: [],
};

export default config;
