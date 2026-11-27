import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Path, Rect } from "react-native-svg"

type Props = {
  size: number
}

// A phone, for phone and electronics shops
export const PhoneDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Rect x={27} y={8} width={42} height={80} rx={10} fill={drawingColors.cream} />
    <Rect x={33} y={18} width={30} height={54} rx={4} fill={drawingColors.sky} strokeWidth={2.5} />
    <Path d="M43 80h10" />
    <Path d="M39 34l6-8" stroke={colors.surface} strokeWidth={3.5} />
  </DrawingFrame>
)
