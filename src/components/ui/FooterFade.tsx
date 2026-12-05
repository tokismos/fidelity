import { colors } from "@/constants/colors"
import { View } from "react-native"
import Svg, { Defs, LinearGradient, Rect, Stop } from "react-native-svg"

// A short fade in the ground color, placed just above a pinned footer,
// so scrolled content slides under it instead of being cut by a hard edge
export const FooterFade = () => (
  <View pointerEvents="none" className="absolute -top-6 left-0 right-0 h-6">
    <Svg width="100%" height="100%">
      <Defs>
        <LinearGradient id="footerFade" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={colors.ground} stopOpacity={0} />
          <Stop offset="1" stopColor={colors.ground} stopOpacity={1} />
        </LinearGradient>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#footerFade)" />
    </Svg>
  </View>
)
