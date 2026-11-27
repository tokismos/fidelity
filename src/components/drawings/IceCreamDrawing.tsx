import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Circle, Path } from "react-native-svg"

type Props = {
  size: number
}

// A scoop of ice cream in a cone
export const IceCreamDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Path d="M31 52l17 39 17-39z" fill={drawingColors.bread} />
    <Path d="M39 58l14 19M48 56l10 13M57 58 43 77M48 56 38 69" stroke={drawingColors.crust} strokeWidth={2} />
    <Path d="M31 52l17 39 17-39" />
    <Path d="M25 52c-5-28 51-28 46 0-4 7-10 1-15 6-5-5-11 2-17-2-4 4-10 1-14-4z" fill={colors.blushDeep} />
    <Path d="M35 41c1-6 5-10 10-11" stroke={colors.surface} strokeWidth={3.5} />
    <Circle cx={50} cy={22} r={6.5} fill={drawingColors.red} />
  </DrawingFrame>
)
