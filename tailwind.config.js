/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      screens: {
        xs: '400px',
      },
      colors: {
        // Deep Forest Green Primary Brand Palette
        forest: {
          DEFAULT: '#173D32',
          deep: '#0F2A22',
          light: '#225546',
          muted: '#3A6B5C',
          dark: '#0A1E18',
        },
        scripture: {
          DEFAULT: '#173D32',
          deep: '#0F2A22',
          light: '#225546',
          muted: '#3A6B5C',
          dark: '#0A1E18',
          surface: '#EAEFE9',
        },
        // Warm Ivory background
        ivory: {
          DEFAULT: '#F7F4EC',
          dark: '#EDE8DC',
          light: '#FDFBF6',
        },
        // Sage Green soft accent
        sage: {
          DEFAULT: '#E5ECE7',
          light: '#F1F5F2',
          dark: '#CAD8CE',
        },
        // Warm Gold accent (dark variant ensures WCAG AA contrast on white/ivory)
        gold: {
          DEFAULT: '#D6B77A',
          light: '#E7CFA0',
          dark: '#826122',
          subtle: '#FBF8F0',
        },
        // Charcoal & Muted Gray Typography Scale
        vachanText: {
          main: '#292F2C',       // Charcoal - Headings & Primary Text
          body: '#3F4743',       // Deep Charcoal-Slate - Comfortable Body Copy
          secondary: '#5A625B',  // Accessible Muted Gray (>= 4.5:1 on ivory/white)
          muted: '#777F78',      // Muted Gray - Subtle captions & borders
        },
        // Harmonious Forest-Charcoal Dark Mode Palette
        darkBg: {
          DEFAULT: '#0B1A15',
          surface: '#11251E',
          card: '#163128',
          hover: '#1E3F34',
          border: '#284F42',
          text: '#F7F4EC',
          muted: '#B8C4BE',
        },
        // Card white
        cardWhite: '#FFFFFF',
      },
      fontFamily: {
        gujarati: ['"Noto Sans Gujarati"', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(23, 61, 50, 0.07), 0 4px 6px -4px rgba(23, 61, 50, 0.04)',
        'soft-lg': '0 10px 28px -6px rgba(23, 61, 50, 0.12), 0 8px 12px -6px rgba(23, 61, 50, 0.05)',
        'soft-xl': '0 20px 38px -10px rgba(23, 61, 50, 0.16)',
        'inner-soft': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.04)',
        'glow-gold': '0 0 22px -3px rgba(214, 183, 122, 0.4)',
        'card': '0 1px 3px 0 rgba(23, 61, 50, 0.06), 0 1px 2px -1px rgba(23, 61, 50, 0.04)',
      },
    },
  },
  plugins: [],
}
