import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Circle, Path } from "react-native-svg"

type Props = {
  size: number
}

// Open scissors, blades up, with pink handles
export const ScissorsDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Path d="M46 50 37 64M50 50l9 14" strokeWidth={10} />
    <Circle cx={30} cy={74} r={11} strokeWidth={10} />
    <Circle cx={66} cy={74} r={11} strokeWidth={10} />
    <Path d="M46 50 37 64M50 50l9 14" stroke={colors.blushDeep} strokeWidth={4.5} />
    <Circle cx={30} cy={74} r={11} stroke={colors.blushDeep} strokeWidth={4.5} />
    <Circle cx={66} cy={74} r={11} stroke={colors.blushDeep} strokeWidth={4.5} />
    <Path d="M25 8l9 4 19 35-9 5z" fill={drawingColors.steel} />
    <Path d="M71 8l-9 4-19 35 9 5z" fill={drawingColors.steel} />
    <Circle cx={48} cy={46} r={2.5} fill={colors.ink} stroke="none" />
  </DrawingFrame>
)
