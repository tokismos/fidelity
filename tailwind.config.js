/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Design tokens. Keep in sync with src/constants/colors.ts
        ground: "#FFF5EA",
        surface: "#FFFDF9",
        sunk: "#F6E6D4",
        ink: {
          DEFAULT: "#5A2F1B",
          2: "#8A5F48",
          3: "#AD8A76",
        },
        line: {
          DEFAULT: "#F0DDC8",
          2: "#DFC2A7",
        },
        // Green: ready, reached, progress
        leaf: {
          DEFAULT: "#3A8347",
          mid: "#86C98A",
          soft: "#CDEBC0",
          ink: "#2C6A38",
        },
        // Yellow: promotions and the prize wheel
        sun: {
          DEFAULT: "#F8CF5F",
          soft: "#FDEDB6",
        },
        // Pastel card fills. `deep` is the same color a step darker, for edges and small parts
        peach: {
          DEFAULT: "#FBD5C5",
          deep: "#F4B49C",
        },
        butter: {
          DEFAULT: "#FCEBB4",
          deep: "#F3D27A",
        },
        blush: {
          DEFAULT: "#FBD3DA",
          deep: "#F0A3B4",
        },
        mint: {
          DEFAULT: "#D5EFCB",
          deep: "#A9D99A",
        },
        // Pink: the "you are here" pin and hearts
        berry: "#E8648A",
        danger: {
          DEFAULT: "#B3261E",
          line: "#EBC4BC",
        },
      },
      fontFamily: {
        app: ["Fredoka_500Medium"],
        "app-bold": ["Fredoka_600SemiBold"],
        "app-black": ["Fredoka_700Bold"],
      },
    },
  },
  plugins: [],
}
