import { Drawing } from "@/components/drawings/Drawing"
import { colors, drawingColors } from "@/constants/colors"
import { DrawingName } from "@/types"
import { View } from "react-native"
import Svg, { Circle, G, Path, Rect } from "react-native-svg"

type Props = {
  // Full width of the drawing, its height follows
  width: number
  // The shop's own drawing, shown on the round sign above the awning
  picture: DrawingName
}

const VIEW_WIDTH = 360
const VIEW_HEIGHT = 190
const SIGN = { cx: 180, cy: 34, r: 30 }
const STRIPES = 8
const AWNING = { topLeft: 104, topRight: 256, bottomLeft: 90, bottomRight: 270, top: 56, bottom: 84 }

// One stripe of the awning, with its scalloped bottom edge
const stripe = (index: number) => {
  const topWidth = (AWNING.topRight - AWNING.topLeft) / STRIPES
  const bottomWidth = (AWNING.bottomRight - AWNING.bottomLeft) / STRIPES
  const topLeft = AWNING.topLeft + index * topWidth
  const bottomLeft = AWNING.bottomLeft + index * bottomWidth
  return `M${topLeft} ${AWNING.top}H${topLeft + topWidth}L${bottomLeft + bottomWidth} ${AWNING.bottom}A${
    bottomWidth / 2
  } 7 0 0 1 ${bottomLeft} ${AWNING.bottom}Z`
}

// The hero of a shop screen: a small shop front with a striped awning between two bushes, and the
// shop's own drawing on a round sign. It only decorates.
export const StorefrontDrawing = ({ width, picture }: Props) => {
  const scale = width / VIEW_WIDTH
  const signSize = SIGN.r * 1.6 * scale

  return (
    <View
      style={{ width, height: VIEW_HEIGHT * scale }}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Svg width={width} height={VIEW_HEIGHT * scale} viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}>
        <G stroke={colors.ink} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Bushes behind the shop */}
          <Path d="M-4 180V150a22 22 0 0 1 36-14a26 26 0 0 1 48 6a18 18 0 0 1 20 20V180z" fill={colors.mint} />
          <Path d="M364 180V150a22 22 0 0 0-36-14a26 26 0 0 0-48 6a18 18 0 0 0-20 20V180z" fill={colors.mint} />
          <Path d="M30 158c4-5 10-6 15-4M318 152c5-3 11-3 15 1" strokeWidth={2.5} />

          {/* The shop */}
          <Rect x={100} y={80} width={160} height={100} rx={4} fill={drawingColors.cream} />

          {/* Door */}
          <Path d="M116 180V118a6 6 0 0 1 6-6h22a6 6 0 0 1 6 6v62" fill={drawingColors.bread} />
          <Rect x={123} y={120} width={20} height={20} rx={3} fill={drawingColors.sky} strokeWidth={2.5} />
          <Path d="M133 120v20M123 130h20" strokeWidth={2} />
          <Rect x={123} y={148} width={20} height={24} rx={3} strokeWidth={2.5} />
          <Circle cx={146} cy={150} r={2} fill={colors.ink} stroke="none" />

          {/* Lit window with a lamp and small plants on the sill */}
          <Rect x={164} y={102} width={80} height={48} rx={5} fill={colors.sunSoft} />
          <Path d="M204 102v8" strokeWidth={2.5} />
          <Path d="M196 118a8 7 0 0 1 16 0z" fill={colors.sun} strokeWidth={2.5} />
          <Path
            d="M172 150c0-7 4-11 9-11s7 4 7 7c1-5 5-8 9-8s8 4 8 12M210 150c0-6 4-10 9-10s9 4 9 10"
            fill={colors.mintDeep}
            strokeWidth={2.5}
          />
          <Rect x={160} y={150} width={88} height={7} rx={3} fill={drawingColors.bread} />

          {/* Striped awning */}
          {Array.from({ length: STRIPES }, (_, index) => (
            <Path
              key={index}
              d={stripe(index)}
              fill={index % 2 === 0 ? colors.blushDeep : colors.surface}
              strokeWidth={2.5}
            />
          ))}

          {/* Potted plant */}
          <Path
            d="M66 150a10 10 0 0 1-2-18a11 11 0 0 1 14-14a11 11 0 0 1 16 6a14 14 0 0 1-2 26z"
            fill={colors.mintDeep}
          />
          <Path d="M64 156h28l-4 24H68z" fill={drawingColors.crust} />
          <Rect x={61} y={150} width={34} height={7} rx={2} fill={drawingColors.crust} />

          {/* Sandwich board */}
          <Path d="M264 180l7-40h20l7 40" fill={drawingColors.bread} />
          <Path d="M273 148h16l4 24h-24z" fill={colors.ink2} strokeWidth={2.5} />
          <Path
            d="M281 167c-4-2.300-6-4.500-4-6.300 1.400-1.200 3.200-.6 4 .8.800-1.400 2.600-2 4-.8 2 1.800 0 4-4 6.300z"
            fill={colors.blushDeep}
            stroke="none"
          />

          {/* Round sign */}
          <Circle cx={SIGN.cx} cy={SIGN.cy} r={SIGN.r} fill={colors.surface} />

          {/* Ground */}
          <Path d="M8 180H352" />
        </G>
      </Svg>
      <View
        className="absolute"
        style={{
          left: SIGN.cx * scale - signSize / 2,
          top: SIGN.cy * scale - signSize / 2,
        }}
      >
        <Drawing name={picture} size={signSize} />
      </View>
    </View>
  )
}
