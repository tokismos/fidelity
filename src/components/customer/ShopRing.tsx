import { Rays } from "@/components/customer/Rays"
import { Drawing } from "@/components/drawings/Drawing"
import { AppText } from "@/components/ui/AppText"
import { PictureBadge } from "@/components/ui/PictureBadge"
import { colors } from "@/constants/colors"
import { DrawingName } from "@/types"
import { shopToneColor } from "@/utils/drawings"
import { ringArcs, ringBadges, ringPoint, RingShop } from "@/utils/shopRing"
import { useWindowDimensions, View } from "react-native"
import Svg, { Circle, Path } from "react-native-svg"

type Props = {
  // Every shop of the customer, in the order of the list under the ring
  shops: (RingShop & { drawing: DrawingName })[]
}

const BADGE = 46
const STROKE = 6
// Degrees left empty between two arcs
const ARC_GAP = 5
// From the ring line out to the end of the marks
const OUTSIDE = BADGE / 2 + 10 + 13 + 4
// The points beside a picture: the space before them and the box they are written in
const LABEL_GAP = 7
const LABEL_WIDTH = 76
const LABEL_HEIGHT = 18

const arcPath = (center: number, radius: number, start: number, end: number) => {
  const from = ringPoint(radius, start)
  const to = ringPoint(radius, end)
  const largeArc = end - start > 180 ? 1 : 0
  return `M ${center + from.x} ${center + from.y} A ${radius} ${radius} 0 ${largeArc} 1 ${center + to.x} ${center + to.y}`
}

// The top of "Your cards": one ring shared by the customer's shops. Each shop owns a part of the line in
// its color, as wide as its share of the points, and the shops with the most points sit on it with their picture.
// It repeats what the list under it says, so screen readers skip it.
export const ShopRing = ({ shops }: Props) => {
  const { width } = useWindowDimensions()
  const radius = Math.round(Math.min(118, Math.max(92, width * 0.28)))
  const size = (radius + OUTSIDE) * 2
  const center = size / 2
  const arcs = ringArcs(shops)
  const badges = ringBadges(shops, arcs)
  const inner = (radius - 13) * 2

  return (
    <View
      className="items-center"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      pointerEvents="none"
    >
      <View style={{ width: size, height: size }}>
        <View className="absolute inset-0">
          <Rays size={size} radius={radius + BADGE / 2} count={20} clear={badges.map((badge) => badge.angle)} />
        </View>
        <View className="absolute inset-0">
          <Svg width={size} height={size}>
            {arcs.length === 1 ? (
              <Circle
                cx={center}
                cy={center}
                r={radius}
                stroke={shopToneColor(arcs[0].tone)}
                strokeWidth={STROKE}
                fill="none"
              />
            ) : (
              arcs.map((arc) => (
                <Path
                  key={arc.id}
                  d={arcPath(center, radius, arc.start + ARC_GAP / 2, arc.end - ARC_GAP / 2)}
                  stroke={shopToneColor(arc.tone)}
                  strokeWidth={STROKE}
                  strokeLinecap="round"
                  fill="none"
                />
              ))
            )}
            <Circle cx={center} cy={center} r={inner / 2} fill={colors.surface} />
          </Svg>
        </View>
        <View className="absolute inset-0 items-center justify-center">
          <Drawing name="star" size={Math.round(inner * 0.62)} />
        </View>
        {badges.map((badge) => {
          const shop = shops.find((item) => item.id === badge.id)
          if (!shop) return null
          const spot = ringPoint(radius, badge.angle)
          // The points sit just outside the picture, on the line from the center: beside it on the
          // sides of the ring, over or under it at the top and the bottom
          const edge = ringPoint(radius + BADGE / 2 + LABEL_GAP, badge.angle)
          const isSide = Math.abs(spot.x) > radius / 2
          const labelLeft = isSide ? (spot.x > 0 ? edge.x : edge.x - LABEL_WIDTH) : edge.x - LABEL_WIDTH / 2
          const labelTop = isSide ? edge.y - LABEL_HEIGHT / 2 : spot.y < 0 ? edge.y - LABEL_HEIGHT : edge.y
          const align = isSide ? (spot.x > 0 ? "text-left" : "text-right") : "text-center"

          return (
            <View key={badge.id} className="absolute inset-0">
              <View
                className="absolute"
                style={{ left: center + spot.x - BADGE / 2, top: center + spot.y - BADGE / 2 }}
              >
                <PictureBadge name={shop.drawing} tone={shop.tone} size={BADGE} />
              </View>
              <AppText
                weight="bold"
                tabular
                numberOfLines={1}
                // The label has a fixed place around the ring, so it grows only a little
                maxFontSizeMultiplier={1.3}
                className={`absolute text-[14px] leading-[18px] ${align}`}
                style={{ left: center + labelLeft, top: center + labelTop, width: LABEL_WIDTH }}
              >
                {shop.points}
              </AppText>
            </View>
          )
        })}
      </View>
    </View>
  )
}
