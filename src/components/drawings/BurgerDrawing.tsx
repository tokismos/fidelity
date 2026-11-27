import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Path, Rect } from "react-native-svg"

type Props = {
  size: number
}

export const BurgerDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Path d="M14 70h68v4a10 10 0 0 1-10 10H24a10 10 0 0 1-10-10z" fill={drawingColors.bread} />
    <Rect x={13} y={56} width={70} height={14} rx={7} fill={drawingColors.cocoa} />
    <Path d="M11 50c4 9 10 3 17 9 7-6 12 0 20 0s13-6 20 0c7-6 13 0 17-9z" fill={colors.mintDeep} />
    <Path d="M14 48c0-28 68-28 68 0z" fill={drawingColors.bread} />
    <Path d="M35 33l3-1M49 28l3 1M61 35l3-1" stroke={drawingColors.cream} strokeWidth={3.5} />
  </DrawingFrame>
)
