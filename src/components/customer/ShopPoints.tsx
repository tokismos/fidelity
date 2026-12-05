import { Drawing } from "@/components/drawings/Drawing"
import { AppText } from "@/components/ui/AppText"
import { ReactNode } from "react"
import { View } from "react-native"

type Props = {
  points: number
  // Right of the points: the promotion running now
  trailing?: ReactNode
}

// The customer's points in the shop: a coin, the number in the number font, and the promotion on the right
export const ShopPoints = ({ points, trailing }: Props) => (
  <View className="mx-5 flex-row items-center gap-3">
    <View
      className="min-w-0 flex-1 flex-row items-center gap-3"
      accessible
      accessibilityLabel={`${points} ${points === 1 ? "point" : "points"}`}
    >
      <Drawing name="coin" size={52} />
      <View className="min-w-0 flex-1">
        <AppText weight="bold" className="text-[14px] leading-[18px] text-ink-2">
          Your points
        </AppText>
        <AppText
          weight="black"
          tabular
          numberOfLines={1}
          adjustsFontSizeToFit
          className="text-[32px] leading-[40px] tracking-[-1px]"
        >
          {points}
        </AppText>
      </View>
    </View>
    {trailing}
  </View>
)
