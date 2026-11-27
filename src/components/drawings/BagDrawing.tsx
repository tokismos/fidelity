import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Circle, Path } from "react-native-svg"

type Props = {
  size: number
}

// A shopping bag, for any kind of shop
export const BagDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Path d="M35 40V28a13 13 0 0 1 26 0v12" />
    <Path d="M22 34h52l6 46a6 6 0 0 1-6 7H22a6 6 0 0 1-6-7z" fill={colors.peachDeep} />
    <Circle cx={35} cy={44} r={2.5} fill={colors.ink} stroke="none" />
    <Circle cx={61} cy={44} r={2.5} fill={colors.ink} stroke="none" />
    <Path
      d="M48 74c-9-6-12-10-9-15 2-3 7-3 9 1 2-4 7-4 9-1 3 5 0 9-9 15z"
      fill={drawingColors.cream}
      strokeWidth={2.5}
    />
  </DrawingFrame>
)
