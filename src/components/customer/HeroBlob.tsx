import { colors } from "@/constants/colors"
import { View } from "react-native"
import Svg, { Path } from "react-native-svg"

type Props = {
  width: number
  height: number
}

// A soft pink cloud behind the picture at the top of a screen. Its flat top bleeds off the screen.
export const HeroBlob = ({ width, height }: Props) => (
  <View className="absolute left-0 top-0">
    <Svg
      width={width}
      height={height}
      viewBox="0 0 400 260"
      preserveAspectRatio="none"
      accessibilityElementsHidden
      importantForAccessibility="no"
    >
      <Path
        d="M10 0H390C399 34 398 66 386 84C402 108 400 146 380 164C388 200 360 224 330 216C316 246 272 256 244 240C222 260 176 262 152 244C124 258 82 252 70 224C38 228 12 204 20 172C2 152 0 118 16 98C2 72 2 32 10 0Z"
        fill={colors.blush}
      />
    </Svg>
  </View>
)
