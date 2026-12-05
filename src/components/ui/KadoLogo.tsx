import { AppText } from "@/components/ui/AppText"
import { KadoLoader } from "@/components/ui/KadoLoader"
import { colors } from "@/constants/colors"
import { View } from "react-native"
import Svg, { Circle, G, Path, Rect } from "react-native-svg"

type Props = {
  // Width and height of the yellow tile
  size?: number
  // Puts the word "Kado" on the right of the mark
  withName?: boolean
  // The mark draws itself once when it shows: the K stroke by stroke, then the bow
  animated?: boolean
}

// The mark is drawn on a 200 grid where the tile sits from 20 to 180, so the view box is cut to the tile
const VIEW_BOX = "20 20 160 160"

// The name next to the mark, in proportion to the tile
const NAME_SIZE = 0.62
const NAME_GAP = 0.2

// The Kado logo: a yellow tile, a black K and an orange red bow tied on top of the K.
// Alone it only decorates, so screen readers skip it. With the name they read "Kado".
export const KadoLogo = ({ size = 64, withName = false, animated = false }: Props) => {
  // The loader draws on the full 200 grid, where the tile is 160 wide, so it is made bigger and centered on the tile
  const mark = animated ? (
    <View className="items-center justify-center" style={{ width: size, height: size }}>
      <KadoLoader size={size * 1.25} loop={false} />
    </View>
  ) : (
    <Svg width={size} height={size} viewBox={VIEW_BOX}>
      <Rect x={20} y={20} width={160} height={160} rx={46} fill={colors.sun} />
      <G stroke={colors.ink} strokeWidth={24} strokeLinecap="round" fill="none">
        <Path d="M80 64 L80 144" />
        <Path d="M84 114 L126 66" />
        <Path d="M100 100 L132 144" />
      </G>
      <G stroke={colors.tomato} strokeWidth={7.5} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <Path d="M80 54 C78 40 64 28 52 33 C40 38 46 52 80 54" />
        <Path d="M80 54 C82 40 96 28 108 33 C120 38 114 52 80 54" />
        <Path d="M80 54 C74 57 67 63 62 72" />
        <Path d="M80 54 C86 57 93 63 98 72" />
      </G>
      <Circle cx={80} cy={54} r={6.5} fill={colors.tomato} />
    </Svg>
  )

  if (!withName) {
    return (
      <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {mark}
      </View>
    )
  }

  const nameSize = Math.round(size * NAME_SIZE)

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel="Kado"
      className="flex-row items-center"
      style={{ gap: Math.round(size * NAME_GAP) }}
    >
      {mark}
      <AppText
        weight="black"
        maxFontSizeMultiplier={1.2}
        className="tracking-[-0.5px]"
        style={{ fontSize: nameSize, lineHeight: Math.round(nameSize * 1.15) }}
      >
        Kado
      </AppText>
    </View>
  )
}
