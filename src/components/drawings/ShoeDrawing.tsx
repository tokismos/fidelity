import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Path } from "react-native-svg"

type Props = {
  size: number
}

// A sneaker seen from the side
export const ShoeDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Path d="M10 62V38c0-5 6-7 9-3 5 6 13 6 17 1l4-7 28 20c11 3 18 6 18 13v2z" fill={drawingColors.red} />
    <Path d="M8 62h80v7a7 7 0 0 1-7 7H15a7 7 0 0 1-7-7z" fill={drawingColors.cream} />
    <Path d="M42 36l-6 8M50 42l-6 8M58 47l-6 8" stroke={colors.surface} strokeWidth={3.5} />
    <Path d="M14 46c6 4 12 5 18 3" stroke={colors.surface} strokeWidth={3} />
  </DrawingFrame>
)
