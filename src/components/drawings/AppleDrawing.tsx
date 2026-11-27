import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Path } from "react-native-svg"

type Props = {
  size: number
}

export const AppleDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Path d="M48 38c-10-10-30-4-28 18 2 20 16 32 28 26 12 6 26-6 28-26 2-22-18-28-28-18z" fill={drawingColors.red} />
    <Path d="M31 51c0-6 4-10 8-11" stroke={colors.surface} strokeWidth={3.5} />
    <Path d="M48 38c0-8 3-14 7-18" />
    <Path d="M54 29c6-12 18-11 23-11-2 13-14 17-23 11z" fill={colors.mintDeep} />
  </DrawingFrame>
)
