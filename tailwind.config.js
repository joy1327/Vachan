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
        // Deep Scripture Blue (from design system & user image)
        scripture: {
          DEFAULT: '#243B53',
          deep: '#102A43',
          light: '#334E68',
          muted: '#486581',
          dark: '#0B1B2B',
          surface: '#EBF1F5',
        },
        // Alias forest to Deep Scripture Blue for backward compatibility
        forest: {
          DEFAULT: '#243B53',
          deep: '#102A43',
          light: '#334E68',
          muted: '#486581',
          dark: '#0B1B2B',
        },
        // Warm Ivory background (from user image)
        ivory: {
          DEFAULT: '#FAF7F0',
          dark: '#F2EDE2',
          light: '#FDFBF7',
        },
        // Sage Green soft accent (from user image)
        sage: {
          DEFAULT: '#E8EFE8',
          light: '#F3F7F3',
          dark: '#D1DFD1',
        },
        // Soft Sacred Gold accent (from user image)
        gold: {
          DEFAULT: '#C6A15B',
          light: '#DFC285',
          dark: '#A17D38',
          subtle: '#FBF8F0',
        },
        // Refined Typography Scale
        vachanText: {
          main: '#1E293B',       // Slate 800 - Headings & High contrast
          body: '#475569',       // Slate 600 - Body Text from user image
          secondary: '#64748B',  // Slate 500 - Secondary captions
          muted: '#94A3B8',      // Slate 400 - Subdued hints
        },
        // Premium Dark Mode Palette
        darkBg: {
          DEFAULT: '#0B132B',
          surface: '#111D35',
          card: '#16253B',
          border: '#263B59',
        },
        // Card white
        cardWhite: '#FFFFFF',
      },
      fontFamily: {
        gujarati: ['"Noto Sans Gujarati"', 'Gujarati MT', '"Shruti"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(36, 59, 83, 0.06), 0 4px 6px -4px rgba(36, 59, 83, 0.04)',
        'soft-lg': '0 10px 25px -5px rgba(36, 59, 83, 0.1), 0 8px 10px -6px rgba(36, 59, 83, 0.04)',
        'soft-xl': '0 20px 35px -10px rgba(36, 59, 83, 0.15)',
        'inner-soft': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.04)',
        'glow-gold': '0 0 20px -3px rgba(198, 161, 91, 0.35)',
        'card': '0 1px 3px 0 rgba(36, 59, 83, 0.05), 0 1px 2px -1px rgba(36, 59, 83, 0.05)',
      },
    },
  },
  plugins: [],
}
