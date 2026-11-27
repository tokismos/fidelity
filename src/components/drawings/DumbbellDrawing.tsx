import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { drawingColors } from "@/constants/colors"
import { G, Rect } from "react-native-svg"

type Props = {
  size: number
}

// A dumbbell, for gyms and sports shops
export const DumbbellDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <G transform="rotate(-24 48 48)">
      <Rect x={28} y={43} width={40} height={10} fill={drawingColors.steel} />
      <Rect x={5} y={36} width={10} height={24} rx={4} fill={drawingColors.sky} />
      <Rect x={81} y={36} width={10} height={24} rx={4} fill={drawingColors.sky} />
      <Rect x={14} y={26} width={15} height={44} rx={6} fill={drawingColors.sky} />
      <Rect x={67} y={26} width={15} height={44} rx={6} fill={drawingColors.sky} />
    </G>
  </DrawingFrame>
)
