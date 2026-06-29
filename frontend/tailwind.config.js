export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          cream: '#F3EEE8',
          paper: '#FFFDF9',
          taupe: '#625548',
          gold: '#BB7420',
          brown: '#352C25',
          sand: '#DBC7AA',
        },
      },
      boxShadow: {
        warm: '0 12px 30px rgba(53, 44, 37, 0.10)',
      },
    },
  },
  plugins: [],
}
