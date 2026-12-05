// Raw colors for props that need one (icons, indicators, SVG). Classes use the same palette from tailwind.config.js
export const colors = {
  ground: "#F4F4F3",
  surface: "#FFFFFF",
  sunk: "#E9E9E6",
  ink: "#1A1A1A",
  ink2: "#5C5C59",
  ink3: "#8C8C88",
  line: "#E2E2DF",
  line2: "#CBCBC7",
  leaf: "#37831C",
  leafBright: "#5BB03A",
  leafMid: "#8FD072",
  leafSoft: "#DDF2D2",
  leafInk: "#2A6A14",
  sun: "#F9D23C",
  sunSoft: "#FDEFB4",
  grape: "#B32BC2",
  grapeSoft: "#F4DAF7",
  tomato: "#E5562D",
  tomatoSoft: "#FBDDD2",
  tomatoBright: "#FF7A52",
  danger: "#C4281C",
  dangerLine: "#F0C4BE",
  white: "#FFFFFF",
}

// Soft shadows (React Native boxShadow), only for the few things that float over the screen
export const shadows = {
  // Round Scan / My code button of the tab bar
  raisedButton: { boxShadow: "0 8px 16px -8px rgba(26,26,26,0.55)" },
  // Undo toast
  toast: { boxShadow: "0 14px 30px -18px rgba(26,26,26,0.5)" },
}

// Slice colors of the prize wheel, one per possible slice (8 max). Neighbors always differ,
// and the last one also stands apart from the first.
export const wheelColors = [
  "#5BB03A", // leaf bright
  "#F9D23C", // sun
  "#B32BC2", // grape
  "#1A1A1A", // ink
  "#E5562D", // tomato
  "#FDEFB4", // sun soft
  "#37831C", // leaf
  "#F4DAF7", // grape soft
]

// Text color that reads on each wheel slice color, in the same order
export const wheelTextColors = ["#1A1A1A", "#1A1A1A", "#FFFFFF", "#FFFFFF", "#FFFFFF", "#1A1A1A", "#FFFFFF", "#1A1A1A"]
