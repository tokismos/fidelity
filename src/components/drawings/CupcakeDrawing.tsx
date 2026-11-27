import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Circle, Path } from "react-native-svg"

type Props = {
  size: number
}

export const CupcakeDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Path d="M28 57l6 28h28l6-28z" fill={colors.blushDeep} />
    <Path d="M40 61l2 22M48 61v22M56 61l-2 22" strokeWidth={2} />
    <Path d="M25 58c-9-7-2-19 7-17 0-15 18-19 25-8 10-4 19 6 13 14 8 4 6 13-2 11z" fill={drawingColors.cream} />
    <Path d="M51 15c2-5 6-7 9-7" />
    <Circle cx={48} cy={21} r={7} fill={drawingColors.red} />
  </DrawingFrame>
)
