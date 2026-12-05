import { colors } from "@/constants/colors"
import { ringPoint } from "@/utils/shopRing"
import Svg, { Line } from "react-native-svg"

type Props = {
  // Side of the square canvas. The marks are drawn around its center.
  size: number
  // The marks go around a circle of this radius
  radius?: number
  // Or around a square with this half side
  box?: number
  // Space between the shape and the marks
  gap?: number
  count?: number
  // Angles (degrees clockwise from the top) to leave empty, e.g. where a number sits
  clear?: number[]
}

const LONG = 13
const SHORT = 8
const CLEARANCE = 21

// Short black marks all around a shape, like rays around a sun. They only decorate.
export const Rays = ({ size, radius = 0, box, gap = 10, count = 16, clear = [] }: Props) => {
  const center = size / 2
  const step = 360 / count
  // Half a step off, so no mark sits straight up where a pointer or a notch can be
  const angles = Array.from({ length: count }, (_, index) => (index + 0.5) * step).filter(
    (angle) => !clear.some((empty) => Math.abs(((angle - empty + 540) % 360) - 180) < CLEARANCE),
  )

  return (
    <Svg width={size} height={size} accessibilityElementsHidden importantForAccessibility="no">
      {angles.map((angle, index) => {
        const radians = (angle * Math.PI) / 180
        const edge =
          box === undefined ? radius : box / Math.max(Math.abs(Math.sin(radians)), Math.abs(Math.cos(radians)))
        const from = ringPoint(edge + gap, angle)
        const to = ringPoint(edge + gap + (index % 2 === 0 ? LONG : SHORT), angle)

        return (
          <Line
            key={angle}
            x1={center + from.x}
            y1={center + from.y}
            x2={center + to.x}
            y2={center + to.y}
            stroke={colors.ink}
            strokeWidth={2.5}
            strokeLinecap="round"
          />
        )
      })}
    </Svg>
  )
}
