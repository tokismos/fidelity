import { MascotClip, MascotGif } from "@/types"

// The mascot's act on the prize wheel screen. Each clip is a sheet of 300 px frames cut from a short
// Higgsfield video (shot on green, the green removed), so the mascot really runs and moves.
// To redo one: make the video on a pure green background, then rebuild the sheet with ffmpeg
// (chromakey, scale to 300, tile).

// Runs to the right (every clip looks right, `WheelMascot` mirrors them when it comes from the right).
// Played from its first frame each time; it is longer than the run itself.
export const WHEEL_RUN_CLIP: MascotClip = {
  source: require("../../assets/mascot/wheel-run-sheet.png"),
  columns: 5,
  rows: 4,
  frames: 20,
  fps: 16,
}

// Pulls both fists back, shoves with both hands, then stands back. It starts and ends on the first frame of the watch clip.
export const WHEEL_PUSH_CLIP: MascotClip = {
  source: require("../../assets/mascot/wheel-push-sheet.png"),
  columns: 6,
  rows: 5,
  frames: 30,
  fps: 20,
}

// The frame of the push clip where the hands go out: the wheel starts turning on it
export const WHEEL_PUSH_HIT_FRAME = 12

// Bounces and hops while it watches the wheel. It loops.
export const WHEEL_WATCH_CLIP: MascotClip = {
  source: require("../../assets/mascot/wheel-watch-sheet.png"),
  columns: 8,
  rows: 6,
  frames: 48,
  fps: 12,
}

// The prize reveal, shown when the wheel stops. The wheel already told the prize, so there is no suspense here,
// only the party: it faces the viewer and jumps with both arms up, and a wide arc of stars bursts out around it,
// as if it tossed the prize up. Then it lands and keeps its arms up.
// It is a GIF at full size (1380 px, from a 1080p video) and not a sheet: this mascot is shown big,
// and one sheet cannot hold frames that large, so it looked blurry. The grey ground is part of the picture.
// To redo it: remove the green, put each frame on the ground color, then build the GIF with ffmpeg
// (palettegen, paletteuse with no dither, 12 frames per second, no loop, `-final_delay 6000`).
// The last frame stays for a minute: Android plays a GIF again and again, and this keeps it on its last frame
// until the still picture takes its place. It is shown with expo-image, the Image of React Native
// does not play a GIF on Android.
export const WHEEL_REVEAL: MascotGif = {
  animation: require("../../assets/mascot/wheel-reveal.gif"),
  still: require("../../assets/mascot/wheel-reveal-still.png"),
  frames: 24,
  frameMs: 80,
}

// The frame where it jumps: the prize comes out on it
export const WHEEL_REVEAL_PRIZE_FRAME = 3

// The frame where it starts to fall back: the prize comes down a little with it
export const WHEEL_REVEAL_FALL_FRAME = 12

// The way of the prize, as parts of the frame from its top left corner: it starts at the bow of the mascot,
// flies up to `top` above the jump, then comes down to `to` once the mascot is back on the ground
export const WHEEL_REVEAL_PRIZE = { x: 0.516, from: 0.35, top: 0.14, to: 0.23 }
