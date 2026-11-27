import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Circle, Path } from "react-native-svg"

type Props = {
  size: number
}

// One slice of pizza
export const PizzaDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Path d="M48 89 17 32c20-12 42-12 62 0z" fill={colors.sun} />
    <Path d="M15 31c21-14 45-14 66 0" strokeWidth={14} />
    <Path d="M15 31c21-14 45-14 66 0" stroke={drawingColors.bread} strokeWidth={8} />
    <Circle cx={38} cy={45} r={6} fill={drawingColors.red} strokeWidth={2.5} />
    <Circle cx={58} cy={49} r={6} fill={drawingColors.red} strokeWidth={2.5} />
    <Circle cx={47} cy={66} r={5} fill={drawingColors.red} strokeWidth={2.5} />
  </DrawingFrame>
)
