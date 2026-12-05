import { colors } from "@/constants/colors"
import { useEffect } from "react"
import Animated, {
  cancelAnimation,
  Easing,
  SharedValue,
  useAnimatedProps,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated"
import Svg, { Circle, Path, Rect } from "react-native-svg"

type Stroke = {
  d: string
  color: string
  width: number
  // Real length of the path, in drawing units
  length: number
  // When it is drawn and when it is erased: start and end, in ms from the start of the loop
  draw: [number, number]
  erase: [number, number]
}

type Props = {
  size?: number
  // False draws the logo once and keeps it, for a logo that builds itself. True (the default) loops, for loading.
  loop?: boolean
}

type StrokeProps = {
  stroke: Stroke
  // Where the loop is, from 0 to 1
  progress: SharedValue<number>
}

// Drawing units: the tile is 160 wide in a 200 square
const VIEW = 200
const LOOP_MS = 3200
// The finished picture, shown still when the phone asks for less motion
const STILL_MS = 1700
// Where a logo drawn once stops: all drawn, the pop is over and nothing is erased yet
const ONCE_MS = 1900
const KNOT = { x: 80, y: 54, radius: 6.5 }
const BOW_WIDTH = 7.5

// Lengths are measured ahead (react-native-svg has no pathLength): lines are exact, curves are sampled
const K_STROKES: Stroke[] = [
  { d: "M80 64 L80 144", color: colors.ink, width: 24, length: 80, draw: [0, 380], erase: [1950, 2300] },
  { d: "M84 114 L126 66", color: colors.ink, width: 24, length: 63.78, draw: [260, 600], erase: [2080, 2420] },
  { d: "M100 100 L132 144", color: colors.ink, width: 24, length: 54.41, draw: [480, 820], erase: [2210, 2550] },
]

// The bow: left loop, right loop, left tail, right tail
const BOW_STROKES: Stroke[] = [
  {
    d: "M80 54 C78 40 64 28 52 33 C40 38 46 52 80 54",
    color: colors.tomato,
    width: BOW_WIDTH,
    length: 88.03,
    draw: [760, 1120],
    erase: [2340, 2680],
  },
  {
    d: "M80 54 C82 40 96 28 108 33 C120 38 114 52 80 54",
    color: colors.tomato,
    width: BOW_WIDTH,
    length: 88.03,
    draw: [940, 1300],
    erase: [2440, 2780],
  },
  {
    d: "M80 54 C74 57 67 63 62 72",
    color: colors.tomato,
    width: BOW_WIDTH,
    length: 25.82,
    draw: [1180, 1420],
    erase: [2560, 2840],
  },
  {
    d: "M80 54 C86 57 93 63 98 72",
    color: colors.tomato,
    width: BOW_WIDTH,
    length: 25.82,
    draw: [1240, 1480],
    erase: [2600, 2880],
  },
]

const AnimatedPath = Animated.createAnimatedComponent(Path)
const AnimatedCircle = Animated.createAnimatedComponent(Circle)

// How far `t` is between `from` and `to`, from 0 to 1
const seg = (t: number, from: number, to: number) => {
  "worklet"
  return Math.max(0, Math.min(1, (t - from) / (to - from)))
}

const easeOut = (x: number) => {
  "worklet"
  return 1 - Math.pow(1 - x, 3)
}

const easeIn = (x: number) => {
  "worklet"
  return x * x * x
}

// Goes a little too far, then settles
const back = (x: number) => {
  "worklet"
  const c = 1.70158
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2)
}

// One stroke that draws itself from its start, then is erased from its start
const LoaderStroke = ({ stroke, progress }: StrokeProps) => {
  const animatedProps = useAnimatedProps(() => {
    const t = progress.value * LOOP_MS
    const drawn = easeOut(seg(t, stroke.draw[0], stroke.draw[1]))
    const erased = easeIn(seg(t, stroke.erase[0], stroke.erase[1]))

    return {
      // One full dash pattern (3 lengths) is added so the offset never goes under zero. It looks the same.
      strokeDashoffset: stroke.length * (3 + 1.05 * (1 - drawn) - 1.05 * erased),
      // Hides the round end dot before the stroke starts and after it is erased
      strokeOpacity: Math.min(1, drawn * 4) * Math.min(1, (1 - erased) * 4),
    }
  })

  return (
    <AnimatedPath
      d={stroke.d}
      fill="none"
      stroke={stroke.color}
      strokeWidth={stroke.width}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={[stroke.length, 2 * stroke.length]}
      animatedProps={animatedProps}
    />
  )
}

// The big loader: the K is drawn stroke by stroke, the bow is tied on top, then it all unwinds and starts again
export const KadoLoader = ({ size = 96, loop = true }: Props) => {
  const isStill = useReducedMotion()
  const progress = useSharedValue(isStill ? STILL_MS / LOOP_MS : 0)

  useEffect(() => {
    if (isStill) return
    progress.value = 0
    progress.value = loop
      ? withRepeat(withTiming(1, { duration: LOOP_MS, easing: Easing.linear }), -1)
      : withTiming(ONCE_MS / LOOP_MS, { duration: ONCE_MS, easing: Easing.linear })
    return () => cancelAnimation(progress)
  }, [isStill, loop, progress])

  // The whole tile grows a little once the bow is tied. Its center is the center of the drawing.
  const popStyle = useAnimatedStyle(() => {
    const t = progress.value * LOOP_MS
    return { transform: [{ scale: 1 + 0.045 * Math.sin(Math.PI * seg(t, 1440, 1820)) }] }
  })

  // The knot pops in when the loops close and shrinks away last
  const knotProps = useAnimatedProps(() => {
    const t = progress.value * LOOP_MS
    const tied = seg(t, 1120, 1340)
    const scale = tied === 0 ? 0 : back(tied) * (1 - easeIn(seg(t, 2760, 2900)))
    return { r: KNOT.radius * scale }
  })

  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[{ width: size, height: size }, popStyle]}
    >
      <Svg width={size} height={size} viewBox={`0 0 ${VIEW} ${VIEW}`}>
        <Rect x={20} y={20} width={160} height={160} rx={46} fill={colors.sun} />
        {/* A faint K that stays, so the tile is never empty */}
        {K_STROKES.map((stroke) => (
          <Path
            key={stroke.d}
            d={stroke.d}
            fill="none"
            stroke={colors.ink}
            strokeOpacity={0.1}
            strokeWidth={stroke.width}
            strokeLinecap="round"
          />
        ))}
        {[...K_STROKES, ...BOW_STROKES].map((stroke) => (
          <LoaderStroke key={stroke.d} stroke={stroke} progress={progress} />
        ))}
        <AnimatedCircle cx={KNOT.x} cy={KNOT.y} fill={colors.tomato} animatedProps={knotProps} />
      </Svg>
    </Animated.View>
  )
}
