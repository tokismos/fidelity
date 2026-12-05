/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Design tokens. Keep in sync with src/constants/colors.ts
        ground: "#F4F4F3",
        surface: "#FFFFFF",
        sunk: "#E9E9E6",
        ink: {
          DEFAULT: "#1A1A1A",
          2: "#5C5C59",
          3: "#8C8C88",
        },
        line: {
          DEFAULT: "#E2E2DF",
          2: "#CBCBC7",
        },
        // Green: ready, reached, progress. `bright` is the shop color, never behind small text
        leaf: {
          DEFAULT: "#37831C",
          bright: "#5BB03A",
          mid: "#8FD072",
          soft: "#DDF2D2",
          ink: "#2A6A14",
        },
        // Yellow: number tags, promotions and the prize wheel
        sun: {
          DEFAULT: "#F9D23C",
          soft: "#FDEFB4",
        },
        // Purple and orange red: shop colors, with green and yellow
        grape: {
          DEFAULT: "#B32BC2",
          soft: "#F4DAF7",
        },
        tomato: {
          DEFAULT: "#E5562D",
          soft: "#FBDDD2",
          // The loader on a black button
          bright: "#FF7A52",
        },
        danger: {
          DEFAULT: "#C4281C",
          line: "#F0C4BE",
        },
      },
      fontFamily: {
        app: ["Gabarito_500Medium"],
        "app-bold": ["Gabarito_600SemiBold"],
        "app-black": ["Gabarito_800ExtraBold"],
        // Numbers: wide digits with a slashed zero
        num: ["MartianMono_700Bold"],
        "num-black": ["MartianMono_800ExtraBold"],
      },
    },
  },
  plugins: [],
}
