import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { drawingColors } from "@/constants/colors"
import { Ellipse, G, Path } from "react-native-svg"

type Props = {
  size: number
}

// A paw print, for pet shops
export const PawDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <G transform="rotate(-22 20 46)">
      <Ellipse cx={20} cy={46} rx={8} ry={11} fill={drawingColors.cocoa} />
    </G>
    <Ellipse cx={37} cy={27} rx={8.5} ry={12} fill={drawingColors.cocoa} />
    <Ellipse cx={59} cy={27} rx={8.5} ry={12} fill={drawingColors.cocoa} />
    <G transform="rotate(22 76 46)">
      <Ellipse cx={76} cy={46} rx={8} ry={11} fill={drawingColors.cocoa} />
    </G>
    <Path
      d="M48 48c-13 0-24 11-24 23 0 9 9 12 16 9 5-2 11-2 16 0 7 3 16 0 16-9 0-12-11-23-24-23z"
      fill={drawingColors.cocoa}
    />
  </DrawingFrame>
)
