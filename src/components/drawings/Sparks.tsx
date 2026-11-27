import { colors } from "@/constants/colors"
import Svg, { G, Path } from "react-native-svg"

type Props = {
  // Which side of a title the marks sit on: they fan out away from it
  side: "left" | "right"
  size?: number
  color?: string
}

// Three short hand drawn strokes beside a title or a big number
export const Sparks = ({ side, size = 28, color = colors.sun }: Props) => (
  <Svg width={size} height={size} viewBox="0 0 32 32" accessibilityElementsHidden importantForAccessibility="no">
    <G
      stroke={color}
      strokeWidth={4}
      strokeLinecap="round"
      fill="none"
      transform={side === "right" ? "translate(32 0) scale(-1 1)" : undefined}
    >
      <Path d="M24 9 16 3" />
      <Path d="M19 18 7 17" />
      <Path d="M23 26l-7 5" />
    </G>
  </Svg>
)
