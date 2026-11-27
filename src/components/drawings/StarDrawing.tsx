import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors } from "@/constants/colors"
import { Path } from "react-native-svg"

type Props = {
  size: number
}

export const StarDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Path d="M48 12l10 24 26 2-20 17 6 25-22-13-22 13 6-25-20-17 26-2z" fill={colors.sun} strokeWidth={3.5} />
    <Path d="M36 44c2-5 5-8 9-10" stroke={colors.surface} strokeWidth={3.5} />
  </DrawingFrame>
)
