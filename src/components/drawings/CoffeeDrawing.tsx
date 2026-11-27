import { DrawingFrame } from "@/components/drawings/DrawingFrame"
import { colors, drawingColors } from "@/constants/colors"
import { Ellipse, Path } from "react-native-svg"

type Props = {
  size: number
}

// A cup of coffee with a heart in the foam, on its saucer
export const CoffeeDrawing = ({ size }: Props) => (
  <DrawingFrame size={size}>
    <Path d="M38 24c-4-4 4-8 0-13" />
    <Path d="M53 22c-4-4 4-8 0-13" />
    <Ellipse cx={46} cy={75} rx={38} ry={11} fill={drawingColors.cream} />
    <Path d="M70 47c17-4 19 16-2 18" strokeWidth={10} />
    <Path d="M70 47c17-4 19 16-2 18" stroke={colors.surface} strokeWidth={4} />
    <Path d="M18 41c0 20 10 32 28 32s28-12 28-32z" fill={colors.surface} />
    <Ellipse cx={46} cy={41} rx={28} ry={10} fill={colors.surface} />
    <Ellipse cx={46} cy={41.5} rx={21.5} ry={6.5} fill={drawingColors.cocoa} strokeWidth={2.5} />
    <Path
      d="M46 46c-5.500-2.800-7.500-5.500-5-7.500 1.800-1.400 3.900-.6 5 1 1.100-1.600 3.200-2.400 5-1 2.500 2 .5 4.700-5 7.500z"
      fill={drawingColors.cream}
      stroke="none"
    />
  </DrawingFrame>
)
