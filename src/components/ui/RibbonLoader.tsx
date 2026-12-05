import { colors } from "@/constants/colors"
import { useEffect } from "react"
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedProps,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated"
import Svg, { Circle, Path } from "react-native-svg"

type Props = {
  // The width. The height follows the shape of the bow.
  size?: number
  color?: string
}

// Drawing units: the bow fits in a box of 172 by 112 that starts at 14, 40
const VIEW = { x: 14, y: 40, width: 172, height: 112 }
const KNOT = { x: 100, y: 96, radius: 9 }
const WIDTH = 10
// A figure eight through the knot: left loop, then right loop
const BOW = "M100 96 C80 62 34 58 34 90 C34 120 80 116 100 96 C120 76 166 72 166 102 C166 134 120 130 100 96"
// Real length of the bow path, measured ahead by sampling (react-native-svg has no pathLength)
const BOW_LENGTH = 343.6

// One lap of the ribbon. The tails sway once per lap.
const LAP_MS = 1500
// The ribbon gets longer and shorter over two laps, so the whole motion repeats every 3000 ms
const CYCLE_MS = 3000
// The frame shown still when the phone asks for less motion
const STILL_MS = 1700

const AnimatedPath = Animated.createAnimatedComponent(Path)

// Both tails, turned by `degrees` around the knot
const tailsPath = (degrees: number) => {
  "worklet"
  const radians = (degrees * Math.PI) / 180
  const cos = Math.cos(radians)
  const sin = Math.sin(radians)
  const turn = (x: number, y: number) => {
    const dx = x - KNOT.x
    const dy = y - KNOT.y
    return `${(KNOT.x + dx * cos - dy * sin).toFixed(2)} ${(KNOT.y + dx * sin + dy * cos).toFixed(2)}`
  }
  const left = `M${KNOT.x} ${KNOT.y} C${turn(95, 110)} ${turn(88, 122)} ${turn(78, 132)}`
  const right = `M${KNOT.x} ${KNOT.y} C${turn(105, 110)} ${turn(112, 122)} ${turn(122, 132)}`
  return `${left} ${right}`
}

// The small loader: a ribbon runs around the bow without end. For a button or the end of a list.
export const RibbonLoader = ({ size = 32, color = colors.tomato }: Props) => {
  const isStill = useReducedMotion()
  const progress = useSharedValue(isStill ? STILL_MS / CYCLE_MS : 0)

  useEffect(() => {
    if (isStill) return
    progress.value = 0
    progress.value = withRepeat(withTiming(1, { duration: CYCLE_MS, easing: Easing.linear }), -1)
    return () => cancelAnimation(progress)
  }, [isStill, progress])

  const runProps = useAnimatedProps(() => {
    const time = progress.value * CYCLE_MS
    // Where the ribbon starts and how long it is, both as a share of the bow
    const position = (time / LAP_MS) % 1
    const length = 0.3 + 0.13 * Math.sin((time / CYCLE_MS) * 2 * Math.PI)

    return {
      strokeDasharray: [length * BOW_LENGTH, (1 - length) * BOW_LENGTH],
      // Same as minus the position, moved by one full bow so the offset never goes under zero
      strokeDashoffset: (1 - position) * BOW_LENGTH,
    }
  })

  const tailsProps = useAnimatedProps(() => {
    const time = progress.value * CYCLE_MS
    return { d: tailsPath(5 * Math.sin((time / LAP_MS) * 2 * Math.PI)) }
  })

  return (
    <Svg
      width={size}
      height={Math.round((size * VIEW.height) / VIEW.width)}
      viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <AnimatedPath fill="none" stroke={color} strokeWidth={WIDTH} strokeLinecap="round" animatedProps={tailsProps} />
      {/* The faint track the ribbon runs on */}
      <Path d={BOW} fill="none" stroke={color} strokeOpacity={0.22} strokeWidth={WIDTH} />
      <AnimatedPath
        d={BOW}
        fill="none"
        stroke={color}
        strokeWidth={WIDTH}
        strokeLinecap="round"
        animatedProps={runProps}
      />
      <Circle cx={KNOT.x} cy={KNOT.y} r={KNOT.radius} fill={color} />
    </Svg>
  )
}
