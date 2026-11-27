import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Ellipse, G, Path } from "react-native-svg"

type Props = {
  size: number
}

// A horn of the croissant: a drop that ends in a point, drawn around its own center
const HORN = "M0-13c8 0 11 9 8 18C6 12 2 19 0 21c-2-2-6-9-8-16-3-9 0-18 8-18z"

// A crescent made of five rolled layers: two pointed horns, two side rolls and the big middle roll on top
export const CroissantDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <G transform="translate(15 58) rotate(28)">
      <Path d={HORN} fill={drawingColors.bread} />
    </G>
    <G transform="translate(81 58) rotate(-28)">
      <Path d={HORN} fill={drawingColors.bread} />
    </G>
    <G transform="translate(29 44) rotate(-38)">
      <Ellipse rx={13} ry={18} fill={drawingColors.bread} />
      <Path d="M-5-9c-2 5-2 11 0 16" stroke={drawingColors.crust} strokeWidth={2.5} />
    </G>
    <G transform="translate(67 44) rotate(38)">
      <Ellipse rx={13} ry={18} fill={drawingColors.bread} />
      <Path d="M5-9c2 5 2 11 0 16" stroke={drawingColors.crust} strokeWidth={2.5} />
    </G>
    <Ellipse cx={48} cy={38} rx={15} ry={20} fill={drawingColors.bread} />
    <Path d="M41 27c-3 6-3 14 0 21" stroke={colors.butter} strokeWidth={3.5} />
    <Path d="M55 29c2 6 2 12 0 18" stroke={drawingColors.crust} strokeWidth={2.5} />
  </DrawingFrame>
)
