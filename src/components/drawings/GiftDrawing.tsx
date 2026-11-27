import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors } from "@/constants/colors"
import { Path, Rect } from "react-native-svg"

type Props = {
  size: number
}

export const GiftDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Path d="M48 31C40 12 19 14 25 26c3 6 14 6 23 5z" fill={colors.sun} />
    <Path d="M48 31c8-19 29-17 23-5-3 6-14 6-23 5z" fill={colors.sun} />
    <Rect x={18} y={44} width={60} height={39} rx={7} fill={colors.blushDeep} />
    <Rect x={12} y={30} width={72} height={18} rx={7} fill={colors.blush} />
    <Path d="M42 30h12v53H42z" fill={colors.sun} />
  </DrawingFrame>
)
