/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF7F0',
        linen: '#F5EFE6',
        cocoa: '#6E5948',
        espresso: '#2D241F',
        gold: '#B88A2D',
        goldSoft: '#E8D3A5',
        sage: '#6E7D5D',
        chamblee: '#B88A2D',
        duluth: '#7B6BB7'
      },
      boxShadow: {
        soft: '0 14px 40px rgba(45,36,31,0.08)',
        glow: '0 18px 60px rgba(184,138,45,0.16)'
      }
    }
  },
  plugins: []
};
