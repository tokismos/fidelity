// The pictures of Kado, the gift box mascot (assets/mascot). Each one goes with a text of the app:
// an empty list, an error, a reward type.
export type MascotName =
  | "hello"
  | "free-item"
  | "percent-off"
  | "money-off"
  | "stamp-card"
  | "free-with-purchase"
  | "no-cards"
  | "keep-collecting"
  | "waiting"
  | "no-customers"
  | "search"
  | "no-wheel"
  | "create-store"
  | "sleeping"
  | "promotion"
  | "no-rewards"
  | "error"
  | "win"
  | "new-customer"
  | "camera"
  // Arms up, cut close: it carries the QR code card (not square, see CodeCard)
  | "code-hold"

// One short animation of the mascot: a sheet of square frames, read left to right, then top to bottom
export type MascotClip = {
  source: number
  columns: number
  rows: number
  frames: number
  // Frames shown per second
  fps: number
}

// An animation of the mascot kept as a GIF that plays once, for when it is shown too big for a sheet of frames.
// A GIF has no soft see-through edge, so the grey ground is part of the picture.
export type MascotGif = {
  animation: number
  // Its last frame, shown once it has played, and alone when the phone asks for less motion
  still: number
  frames: number
  // How long each frame shows, in ms
  frameMs: number
}
