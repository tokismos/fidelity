// Raw colors for props that need one (icons, indicators, drawings). Classes use the same palette from tailwind.config.js
export const colors = {
  ground: "#FFF5EA",
  surface: "#FFFDF9",
  sunk: "#F6E6D4",
  ink: "#5A2F1B",
  ink2: "#8A5F48",
  ink3: "#AD8A76",
  line: "#F0DDC8",
  line2: "#DFC2A7",
  leaf: "#3A8347",
  leafMid: "#86C98A",
  leafSoft: "#CDEBC0",
  leafInk: "#2C6A38",
  sun: "#F8CF5F",
  sunSoft: "#FDEDB6",
  peach: "#FBD5C5",
  peachDeep: "#F4B49C",
  butter: "#FCEBB4",
  butterDeep: "#F3D27A",
  blush: "#FBD3DA",
  blushDeep: "#F0A3B4",
  mint: "#D5EFCB",
  mintDeep: "#A9D99A",
  berry: "#E8648A",
  danger: "#B3261E",
  dangerLine: "#EBC4BC",
  white: "#FFFFFF",
}

// Fills used only inside the drawings (src/components/drawings)
export const drawingColors = {
  cream: "#FFF3DC",
  bread: "#EDB25E",
  crust: "#D98E3F",
  cocoa: "#A9683C",
  red: "#EE6B5E",
  sky: "#B4DAF0",
  steel: "#E6EAEE",
}

// Soft shadows (React Native boxShadow), only for the few raised things the design allows
export const shadows = {
  // Raised Scan / My code tab button
  raisedButton: { boxShadow: "0 8px 16px -8px rgba(90,47,27,0.7)" },
  // The floating tab bar
  tabBar: { boxShadow: "0 6px 18px -10px rgba(90,47,27,0.35)" },
  // "You are here" marker of the path
  leafMarker: { boxShadow: "0 6px 14px -6px rgba(58,131,71,0.7)" },
  // Undo toast
  toast: { boxShadow: "0 14px 30px -18px rgba(90,47,27,0.45)" },
  // Thin inner ring so light color dots stand out on white
  dotRing: { boxShadow: "inset 0 0 0 1px rgba(90,47,27,0.14)" },
}

// Slice colors of the prize wheel, one per possible slice (8 max). Neighbors always differ,
// and the last one also stands apart from the first.
export const wheelColors = [
  "#F0A3B4", // blush deep
  "#FCEBB4", // butter
  "#A9D99A", // mint deep
  "#FBD5C5", // peach
  "#F8CF5F", // sun
  "#FBD3DA", // blush
  "#D5EFCB", // mint
  "#F4B49C", // peach deep
]
