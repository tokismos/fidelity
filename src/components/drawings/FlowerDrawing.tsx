import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors } from "@/constants/colors"
import { Circle, Path } from "react-native-svg"

type Props = {
  size: number
}

// Petals around the center, clockwise from the top
const PETALS = [
  { x: 48, y: 19 },
  { x: 62, y: 27 },
  { x: 62, y: 43 },
  { x: 48, y: 51 },
  { x: 34, y: 43 },
  { x: 34, y: 27 },
]

export const FlowerDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Path d="M48 52v38" />
    <Path d="M48 78c-9-13-20-9-23-7 4 13 16 13 23 7z" fill={colors.mintDeep} />
    <Path d="M48 70c9-13 20-9 23-7-4 13-16 13-23 7z" fill={colors.mintDeep} />
    {PETALS.map((petal) => (
      <Circle key={`${petal.x}-${petal.y}`} cx={petal.x} cy={petal.y} r={10} fill={colors.blushDeep} />
    ))}
    <Circle cx={48} cy={35} r={9} fill={colors.sun} />
  </DrawingFrame>
)
