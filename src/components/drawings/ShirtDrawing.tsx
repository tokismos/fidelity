import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Path } from "react-native-svg"

type Props = {
  size: number
}

// A T-shirt, for clothes shops
export const ShirtDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Path d="M34 14c4 9 24 9 28 0l24 13-9 18-11-5v44H30V40l-11 5-9-18z" fill={drawingColors.sky} />
    <Path d="M34 14c4 9 24 9 28 0" />
    <Path d="M48 62c-7-5-9-8-7-12 2-3 5-2 7 1 2-3 5-4 7-1 2 4 0 7-7 12z" fill={colors.blushDeep} strokeWidth={2.5} />
  </DrawingFrame>
)
