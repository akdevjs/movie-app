/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}","./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins_400Regular'],
        'poppins-medium': ['Poppins_500Medium'],
        'poppins-semibold': ['Poppins_600SemiBold'],
        'poppins-bold': ['Poppins_700Bold'],
      },
      colors: {
        primary:{
          blue: "#61C3F2",
          gray: "#827D88",
          purple: "#F6F6FA",
          yellow: "#CD9D0F",
          pink:"#E26CA5",
          accent:"#15D2BC",
        },
        secondary:{
          gray: "#DBDBDF",
          purple:"#564CA3",
        },
        tertiary:{
          gray: "#F6F6FA",
        },
      },
    },
  },
  plugins: [],
}