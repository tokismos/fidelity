import { MascotClipView } from "@/components/MascotClipView"
import { WHEEL_PUSH_CLIP, WHEEL_PUSH_HIT_FRAME, WHEEL_RUN_CLIP, WHEEL_WATCH_CLIP } from "@/constants/wheelMascotClips"
import { MascotClip } from "@/types"
import { useCallback, useEffect, useRef } from "react"
import { useWindowDimensions } from "react-native"
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated"
import { scheduleOnRN } from "react-native-worklets"

// Where the mascot is in its act, in order:
// away (out of sight, off the side of the screen), coming (runs to the wheel), waiting (at the wheel, the prize is not known yet),
// pushing (gives the wheel a push), watching (the wheel turns), cheering (the wheel stopped), then away again.
// A fast answer skips waiting: it goes from coming straight to pushing.
export type WheelMascotPhase = "away" | "coming" | "waiting" | "pushing" | "watching" | "cheering"

type ClipName = "run" | "push" | "watch"

type Props = {
  // Side of the wheel and of the square stage around it. The wheel sits in the middle of the stage,
  // and the stage in the middle of the screen (left to right).
  wheelSize: number
  stageSize: number
  phase: WheelMascotPhase
  // Called when it reaches the wheel
  onArrived: () => void
  // Called when its arm goes out: the wheel must start turning now
  onPush: () => void
}

// The side of the wheel it comes from and stands on: 1 the right, -1 the left.
// The clips are drawn looking right, so on the right side they are mirrored.
// From the right its push goes the way the wheel turns: the bottom of the wheel moves to the left.
const SIDE: number = 1

// Place and size, as parts of the wheel size, written for the left side and mirrored for the right.
// Left and top go from the wheel's own top left corner to the top left corner of the frame.
// The mascot stands in the empty corner under the wheel, on its side,
// so its body stays off the slices and its stretched arm lands on the wheel.
const MASCOT_SIZE = 0.5
const MASCOT_LEFT = -0.18
const MASCOT_TOP = 0.67
// Extra points past the edge of the screen while it is away
const AWAY_MARGIN = 12

// Timing, in ms
const RUN_MS = 950
const LEAVE_MS = 700
// Turning around before it runs back out
const TURN_MS = 160
// Crossfade between two clips
const CLIP_FADE_MS = 110
const CHEER_UP_MS = 200
const CHEER_DOWN_MS = 420

// Movement. Distances are parts of the frame size.
// It fades in over this first part of the run, while still off the screen
const RUN_APPEAR = 0.06
// The push clip stays in place, so the frame itself leans back, then into the wheel, with the arm
const PUSH_BACK = -0.03
const PUSH_REACH = 0.06
const CHEER_JUMP = 0.1

const CALM = { duration: CLIP_FADE_MS }

// How far `t` is between `from` and `to`, from 0 to 1
const seg = (t: number, from: number, to: number) => {
  "worklet"
  return Math.max(0, Math.min(1, (t - from) / (to - from)))
}

const easeOut = (x: number) => {
  "worklet"
  return 1 - (1 - x) * (1 - x)
}

// How long these frames of a clip last
const framesMs = (clip: MascotClip, frames: number) => {
  "worklet"
  return (frames / clip.fps) * 1000
}

// One side of a crossfade. The new clip comes in fast and the old one leaves late,
// so the two together stay solid and the wheel never shows through.
const fade = (isShown: boolean) =>
  withTiming(isShown ? 1 : 0, {
    duration: CLIP_FADE_MS,
    easing: isShown ? Easing.out(Easing.quad) : Easing.in(Easing.quad),
  })

// A clip played in a loop from its first frame. Also called on the UI thread, when the push clip ends.
const loop = (clip: MascotClip) => {
  "worklet"
  return withRepeat(withTiming(clip.frames, { duration: framesMs(clip, clip.frames), easing: Easing.linear }), -1)
}

// Kado on the prize wheel screen: it runs in from the side, pushes the wheel, watches it turn and jumps when it stops.
// Every move is a real animated clip (see wheelMascotClips). The sheets are all mounted the whole time,
// so none has to load when it is needed. The push and the watch clip share their first frame,
// so one follows the other with no visible change.
// It is drawn inside the wheel's stage, above the wheel, and never takes room or touches.
// It only decorates: the button and the prize reveal say what happens.
export const WheelMascot = ({ wheelSize, stageSize, phase, onArrived, onPush }: Props) => {
  const { width } = useWindowDimensions()

  // 0 out of sight, 1 at the wheel
  const travel = useSharedValue(0)
  // 1 looks at the wheel, -1 looks away from it (running back out)
  const facing = useSharedValue(1)
  // The push: under 0 leaning back, 1 leaning into the wheel
  const lunge = useSharedValue(0)
  // How high it is off the ground at the wheel, as a part of its size
  const lift = useSharedValue(0)
  const runFrame = useSharedValue(0)
  const pushFrame = useSharedValue(0)
  const watchFrame = useSharedValue(0)
  const runShown = useSharedValue(1)
  const pushShown = useSharedValue(0)
  const watchShown = useSharedValue(0)

  // The latest callbacks, so a new function from the parent doesn't restart anything
  const onArrivedRef = useRef(onArrived)
  const onPushRef = useRef(onPush)
  useEffect(() => {
    onArrivedRef.current = onArrived
    onPushRef.current = onPush
  }, [onArrived, onPush])
  const arrived = useCallback(() => onArrivedRef.current(), [])
  const pushed = useCallback(() => onPushRef.current(), [])

  const size = Math.round(wheelSize * MASCOT_SIZE)
  const inset = (stageSize - wheelSize) / 2
  // Where the frame starts on the left side. On the right side it is the same spot, mirrored in the stage.
  const spot = inset + wheelSize * MASCOT_LEFT
  const left = SIDE > 0 ? stageSize - spot - size : spot
  const top = inset + wheelSize * MASCOT_TOP
  // How far from its spot it is fully off the screen, on its side
  const away = (width - stageSize) / 2 + spot + size + AWAY_MARGIN

  // Every phase starts from where things are right now, so no change of phase can make it jump
  useEffect(() => {
    const show = (clip: ClipName) => {
      runShown.value = fade(clip === "run")
      pushShown.value = fade(clip === "push")
      watchShown.value = fade(clip === "watch")
    }

    if (phase === "away") {
      const from = travel.value
      if (from <= 0) {
        // Already out of sight (also the first time): nothing to play, only stop a run that just began
        travel.value = 0
        facing.value = 1
        return
      }
      // A push that is still playing must not bring the watch clip back
      cancelAnimation(pushFrame)
      show("run")
      runFrame.value = 0
      runFrame.value = loop(WHEEL_RUN_CLIP)
      lift.value = withTiming(0, CALM)
      lunge.value = withTiming(0, CALM)
      // It turns around and runs back out
      facing.value = withTiming(-1, { duration: TURN_MS })
      travel.value = withDelay(
        TURN_MS / 2,
        withTiming(0, { duration: LEAVE_MS * from, easing: Easing.in(Easing.quad) }, (finished) => {
          // Out of sight: it looks at the wheel again for the next spin
          if (finished) facing.value = 1
        }),
      )
      return
    }

    if (phase === "coming") {
      const from = travel.value
      cancelAnimation(pushFrame)
      show("run")
      runFrame.value = 0
      runFrame.value = loop(WHEEL_RUN_CLIP)
      lift.value = withTiming(0, CALM)
      lunge.value = withTiming(0, CALM)
      // Still in sight (it was on its way out): it turns back. Out of sight it only has to look at the wheel.
      facing.value = from > 0 ? withTiming(1, { duration: TURN_MS }) : 1
      travel.value = withTiming(1, { duration: RUN_MS * (1 - from), easing: Easing.linear }, (finished) => {
        if (finished) scheduleOnRN(arrived)
      })
      return
    }

    if (phase === "waiting") {
      // The prize is not known yet: it bounces on the spot, eyes on the wheel
      show("watch")
      watchFrame.value = 0
      watchFrame.value = loop(WHEEL_WATCH_CLIP)
      return
    }

    if (phase === "pushing") {
      const hitMs = framesMs(WHEEL_PUSH_CLIP, WHEEL_PUSH_HIT_FRAME)
      const restMs = framesMs(WHEEL_PUSH_CLIP, WHEEL_PUSH_CLIP.frames - WHEEL_PUSH_HIT_FRAME)
      show("push")
      pushFrame.value = 0
      pushFrame.value = withSequence(
        withTiming(WHEEL_PUSH_HIT_FRAME, { duration: hitMs, easing: Easing.linear }, (finished) => {
          // The arm goes out: the wheel starts turning now
          if (finished) scheduleOnRN(pushed)
        }),
        withTiming(WHEEL_PUSH_CLIP.frames - 0.01, { duration: restMs, easing: Easing.linear }, (finished) => {
          if (!finished) return
          // The push ends on the first frame of the watch clip: swap them in one go, nobody can see it
          watchFrame.value = 0
          watchFrame.value = loop(WHEEL_WATCH_CLIP)
          watchShown.value = 1
          pushShown.value = 0
          runShown.value = 0
        }),
      )
      // The frame leans back while it winds up, then into the wheel with the arm, and comes back
      lunge.value = withSequence(
        withTiming(PUSH_BACK / PUSH_REACH, { duration: hitMs, easing: Easing.out(Easing.quad) }),
        withTiming(1, { duration: 90, easing: Easing.out(Easing.quad) }),
        withTiming(0, { duration: restMs - 90, easing: Easing.inOut(Easing.quad) }),
      )
      return
    }

    // Watching: nothing to start, the end of the push clip brings the watch clip in by itself
    if (phase === "watching") return

    // Cheering: a jump, then it stays until it is sent away
    lift.value = withSequence(
      withTiming(CHEER_JUMP, { duration: CHEER_UP_MS, easing: Easing.out(Easing.quad) }),
      withTiming(0, { duration: CHEER_DOWN_MS, easing: Easing.bounce }),
    )
  }, [
    phase,
    travel,
    facing,
    lunge,
    lift,
    runFrame,
    pushFrame,
    watchFrame,
    runShown,
    pushShown,
    watchShown,
    arrived,
    pushed,
  ])

  // Stops everything when the screen goes away. A stopped animation calls back with `finished` false,
  // so nothing is told to the screen after that.
  useEffect(
    () => () => {
      cancelAnimation(travel)
      cancelAnimation(facing)
      cancelAnimation(lunge)
      cancelAnimation(lift)
      cancelAnimation(runFrame)
      cancelAnimation(pushFrame)
      cancelAnimation(watchFrame)
      cancelAnimation(runShown)
      cancelAnimation(pushShown)
      cancelAnimation(watchShown)
    },
    [travel, facing, lunge, lift, runFrame, pushFrame, watchFrame, runShown, pushShown, watchShown],
  )

  const style = useAnimatedStyle(() => {
    const run = travel.value
    // It slows down into its spot. On the way out this is the other way around.
    const covered = easeOut(run)

    return {
      opacity: seg(run, 0, RUN_APPEAR),
      transform: [
        { translateX: SIDE * ((1 - covered) * away - lunge.value * PUSH_REACH * size) },
        { translateY: -lift.value * size },
        { scaleX: -SIDE * facing.value },
      ],
    }
  })

  return (
    <Animated.View
      className="absolute"
      style={[{ left, top, width: size, height: size }, style]}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <MascotClipView clip={WHEEL_RUN_CLIP} frame={runFrame} opacity={runShown} size={size} />
      <MascotClipView clip={WHEEL_PUSH_CLIP} frame={pushFrame} opacity={pushShown} size={size} />
      <MascotClipView clip={WHEEL_WATCH_CLIP} frame={watchFrame} opacity={watchShown} size={size} />
    </Animated.View>
  )
}
