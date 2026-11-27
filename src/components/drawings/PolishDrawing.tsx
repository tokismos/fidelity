import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Path, Rect } from "react-native-svg"

type Props = {
  size: number
}

// A bottle of nail polish, for salons
export const PolishDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Rect x={40} y={40} width={16} height={12} fill={drawingColors.cream} />
    <Rect x={36} y={8} width={24} height={36} rx={7} fill={drawingColors.cocoa} />
    <Rect x={25} y={49} width={46} height={39} rx={13} fill={colors.blushDeep} />
    <Path d="M34 62v12" stroke={colors.surface} strokeWidth={3.5} />
  </DrawingFrame>
)
