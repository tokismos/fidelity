import { colors } from "@/constants/colors"
import Svg, { Path } from "react-native-svg"

type Props = {
  size?: number
  // Tilt in degrees
  tilt?: number
}

export const Heart = ({ size = 28, tilt = 0 }: Props) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    style={{ transform: [{ rotate: `${tilt}deg` }] }}
    accessibilityElementsHidden
    importantForAccessibility="no"
  >
    <Path
      d="M16 27C6 20 3 14 6 9c3-4 8-3 10 1 2-4 7-5 10-1 3 5 0 11-10 18z"
      fill={colors.berry}
      stroke={colors.ink}
      strokeWidth={2.5}
      strokeLinejoin="round"
    />
    <Path
      d="M9.500 12.500c.5-1.500 1.500-2.300 2.800-2.500"
      stroke={colors.blush}
      strokeWidth={2}
      strokeLinecap="round"
      fill="none"
    />
  </Svg>
)
