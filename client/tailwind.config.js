/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Primary: Deep Alpine Navy (from BHULADAJYU logo wordmark & peaks)
        forest: {
          DEFAULT: '#142B3B',
          deep: '#0C1E2B',
          light: '#1F4258',
        },
        // Secondary: Glacier Blue (snow peaks & mountain mist)
        pine: {
          DEFAULT: '#6FA6BD',
          muted: '#4A7F96',
        },
        // Buransh / Rhododendron accent (echoes the logo's blossom tree)
        geru: {
          DEFAULT: '#B84347',
          deep: '#912E32',
          soft: '#D96468',
        },
        // Slate mist neutral tones
        earth: {
          DEFAULT: '#4C6E80',
          warm: '#6FA6BD',
          dark: '#253C4B',
        },
        // Warm Ivory Snow (blends seamlessly with logo background #FEF9EE)
        cream: {
          DEFAULT: '#FAF8F3',
          soft: '#FFFFFF',
          dark: '#EAE7DE',
        },
        // Sunlit Amber (rising sun & cottage lantern glow)
        gold: {
          DEFAULT: '#E89B35',
          light: '#F4BE6A',
          deep: '#B06A12',
        },
        // Text: Deep Charcoal
        charcoal: {
          DEFAULT: '#1F2A32',
          soft: '#465661',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        devanagari: ['"Noto Sans Devanagari"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      borderRadius: {
        pahadi: '1.25rem',
        'pahadi-lg': '1.75rem',
      },
      boxShadow: {
        editorial: '0 28px 70px -24px rgba(12, 30, 43, 0.34)',
        warm: '0 18px 46px -18px rgba(232, 155, 53, 0.34)',
        card: '0 14px 36px -16px rgba(20, 43, 59, 0.16)',
        glow: '0 0 0 1px rgba(111, 166, 189, 0.32), 0 22px 50px -20px rgba(12, 30, 43, 0.38)',
      },
    },
  },
  plugins: [],
};
