import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Circle, Path, Rect } from "react-native-svg"

type Props = {
  size: number
}

// A small shop front with a striped awning, for shops with no picture picked
export const ShopDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Rect x={18} y={36} width={60} height={48} rx={5} fill={drawingColors.cream} />
    <Rect x={26} y={56} width={18} height={28} rx={4} fill={drawingColors.bread} />
    <Circle cx={39.5} cy={71} r={1.5} fill={colors.ink} stroke="none" />
    <Rect x={52} y={56} width={18} height={16} rx={4} fill={drawingColors.sky} />
    <Path
      d="M12 40l9-23h54l9 23a9 6 0 0 1-18 0 9 6 0 0 1-18 0 9 6 0 0 1-18 0 9 6 0 0 1-18 0z"
      fill={colors.blushDeep}
    />
    <Path d="M39 17h18v23a9 6 0 0 1-18 0z" fill={colors.surface} strokeWidth={2.5} />
    <Path d="M30 40l3-23M66 40l-3-23" strokeWidth={2.5} />
  </DrawingFrame>
)
