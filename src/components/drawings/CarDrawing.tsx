import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Circle, Path } from "react-native-svg"

type Props = {
  size: number
}

// A clean car with soap bubbles, for car washes
export const CarDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Circle cx={18} cy={24} r={5} fill={colors.surface} strokeWidth={2.5} />
    <Circle cx={30} cy={14} r={3} fill={colors.surface} strokeWidth={2.5} />
    <Path
      d="M10 66c0-9 5-13 13-15l8-14c2-4 6-6 11-6h16c5 0 8 2 10 6l7 14c7 2 11 6 11 15v6a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z"
      fill={drawingColors.sky}
    />
    <Path d="M32 50l6-11h21l6 11z" fill={drawingColors.cream} strokeWidth={2.5} />
    <Path d="M48 39v11" strokeWidth={2.5} />
    <Circle cx={79} cy={62} r={2.5} fill={colors.sun} strokeWidth={2} />
    <Circle cx={29} cy={76} r={9} fill={colors.ink} />
    <Circle cx={67} cy={76} r={9} fill={colors.ink} />
    <Circle cx={29} cy={76} r={3.5} fill={drawingColors.cream} stroke="none" />
    <Circle cx={67} cy={76} r={3.5} fill={drawingColors.cream} stroke="none" />
  </DrawingFrame>
)
