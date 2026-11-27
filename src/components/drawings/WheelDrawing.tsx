import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Circle, Path } from "react-native-svg"

type Props = {
  size: number
}

const CENTER = { x: 48, y: 42 }
const RADIUS = 30
const SLICES = 8
const SLICE_COLORS = [colors.blushDeep, colors.sun, drawingColors.red, colors.butter]

const rim = (index: number) => {
  const angle = (index / SLICES) * 2 * Math.PI
  return { x: CENTER.x + RADIUS * Math.sin(angle), y: CENTER.y - RADIUS * Math.cos(angle) }
}

// The prize wheel on its stand
export const WheelDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Path d="M37 90l11-34 11 34z" fill={drawingColors.bread} />
    <Path d="M28 90h40" />
    {Array.from({ length: SLICES }, (_, index) => {
      const from = rim(index)
      const to = rim(index + 1)
      return (
        <Path
          key={index}
          d={`M${CENTER.x} ${CENTER.y} L${from.x} ${from.y} A${RADIUS} ${RADIUS} 0 0 1 ${to.x} ${to.y} Z`}
          fill={SLICE_COLORS[index % SLICE_COLORS.length]}
          strokeWidth={2}
        />
      )
    })}
    <Circle cx={CENTER.x} cy={CENTER.y} r={RADIUS} />
    <Circle cx={CENTER.x} cy={CENTER.y} r={5} fill={colors.surface} strokeWidth={2.5} />
    <Path d="M42 5h12l-6 12z" fill={colors.berry} strokeWidth={2.5} />
  </DrawingFrame>
)
