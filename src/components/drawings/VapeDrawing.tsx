import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Circle, G, Path, Rect } from "react-native-svg"

type Props = {
  size: number
}

// A vape pen with a small cloud, for vape shops
export const VapeDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Path d="M22 30c-7 0-10-8-4-12 0-8 11-10 15-4 6-3 13 3 10 9 4 3 2 9-4 9z" fill={colors.surface} strokeWidth={2.5} />
    <G transform="rotate(24 56 58)">
      <Rect x={51} y={18} width={10} height={18} rx={3} fill={drawingColors.cocoa} />
      <Rect x={46} y={34} width={20} height={56} rx={7} fill={drawingColors.sky} />
      <Path d="M46 48h20" strokeWidth={2.5} />
      <Circle cx={56} cy={60} r={3.5} fill={colors.sun} strokeWidth={2.5} />
    </G>
  </DrawingFrame>
)
