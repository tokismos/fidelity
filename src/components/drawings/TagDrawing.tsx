import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Circle, G, Path } from "react-native-svg"

type Props = {
  size: number
}

// A price tag on its string, with a big percent sign, for discounts
export const TagDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <G transform="rotate(-10 48 50)">
      <Path d="M27 50C14 44 6 30 14 20c6-7 16-1 12 8" />
      <Path d="M40 26h36a8 8 0 0 1 8 8v32a8 8 0 0 1-8 8H40L20 50z" fill={colors.sun} />
      <Circle cx={33} cy={50} r={4} fill={drawingColors.cream} strokeWidth={2.5} />
      <Circle cx={53} cy={41} r={5} fill={drawingColors.cream} />
      <Circle cx={71} cy={59} r={5} fill={drawingColors.cream} />
      <Path d="M72 38 52 62" strokeWidth={3.5} />
    </G>
  </DrawingFrame>
)
