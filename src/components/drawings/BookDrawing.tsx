import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Path } from "react-native-svg"

type Props = {
  size: number
}

// An open book
export const BookDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Path d="M8 28h80v52H56c-4 0-6 2-8 5-2-3-4-5-8-5H8z" fill={colors.blushDeep} />
    <Path d="M48 28c-9-8-24-9-34-5v50c10-4 25-3 34 5z" fill={drawingColors.cream} />
    <Path d="M48 28c9-8 24-9 34-5v50c-10-4-25-3-34 5z" fill={drawingColors.cream} />
    <Path d="M48 28v50" />
    <Path
      d="M22 36c6-1 12 0 18 3M22 47c6-1 12 0 18 3M56 39c6-3 12-4 18-3M56 50c6-3 12-4 18-3"
      stroke={drawingColors.crust}
      strokeWidth={2.5}
    />
  </DrawingFrame>
)
