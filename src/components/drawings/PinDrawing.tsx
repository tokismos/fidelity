import { colors } from "@/constants/colors"
import Svg, { Circle, G, Path } from "react-native-svg"

type Props = {
  // Height of the drawing, the width follows
  height?: number
}

const VIEW_WIDTH = 36
const VIEW_HEIGHT = 50

// The pink map pin of "You are here", with small yellow sparks above it
export const PinDrawing = ({ height = 50 }: Props) => (
  <Svg
    width={(height * VIEW_WIDTH) / VIEW_HEIGHT}
    height={height}
    viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
    accessibilityElementsHidden
    importantForAccessibility="no"
  >
    <G stroke={colors.sun} strokeWidth={3} strokeLinecap="round" fill="none">
      <Path d="M8 6l3 4M18 2v6M28 6l-3 4" />
    </G>
    <G stroke={colors.ink} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
      <Path d="M18 48C18 48 7 35 7 24a11 11 0 0 1 22 0c0 11-11 24-11 24z" fill={colors.berry} />
      <Circle cx={18} cy={24} r={4} fill={colors.white} strokeWidth={2} />
    </G>
  </Svg>
)
