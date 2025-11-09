export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        primary: '#4156E8',
        secondary: '#19E3FF',
        background: '#0B0D18',
        textPrimary: '#FFFFFF',
        textSecondary: '#B5B9C9',
        success: '#4ADE80',
        warning: '#FACC15',
        error: '#F87171',
        purple: '#A855F7',
        orange: '#FF8A65'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif']
      },
      backdropBlur: {
        xs: '2px'
      }
    }
  },
  plugins: []
}