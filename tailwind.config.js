/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pw-primary': 'var(--pw-primary)',
        'pw-primary-light': 'var(--pw-primary-light)',
        'pw-primary-dark': 'var(--pw-primary-dark)',
        'pw-secondary': 'var(--pw-secondary)',
        'pw-secondary-light': 'var(--pw-secondary-light)',
        'pw-text': 'var(--pw-text)',
        'pw-text-muted': 'var(--pw-text-muted)',
        'pw-text-subtle': 'var(--pw-text-subtle)',
        'pw-bg': 'var(--pw-bg)',
        'pw-bg-dark': 'var(--pw-bg-dark)',
        'pw-glass': 'var(--pw-glass)',
        'pw-glass-light': 'var(--pw-glass-light)',
        'pw-glass-border': 'var(--pw-glass-border)',
        'pw-glass-hover': 'var(--pw-glass-border-hover)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-slow': 'bounce 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
