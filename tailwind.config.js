/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '480px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
      colors: {
        'comic-red': '#E21818',
        'comic-yellow': '#FFD700',
        'comic-black': '#080808',
        'comic-white': '#FFFFFF',
        'comic-dark-red': '#A51D1D',
      },
      fontFamily: {
        bangers: ['Bangers', 'cursive'],
        anton: ['Anton', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        'comic-sm': '3px 3px 0 #080808',
        'comic': '5px 5px 0 #080808',
        'comic-md': '7px 7px 0 #080808',
        'comic-lg': '11px 11px 0 #080808',
        'comic-red': '5px 5px 0 #E21818',
        'comic-red-lg': '8px 8px 0 #E21818',
        'comic-red-xl': '10px 10px 0 #E21818',
      },
      spacing: {
        'safe-top': 'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
        'safe-left': 'env(safe-area-inset-left)',
        'safe-right': 'env(safe-area-inset-right)',
      }
    },
  },
  plugins: [],
}
