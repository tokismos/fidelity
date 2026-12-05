import { AppText } from "@/components/ui/AppText"
import { View } from "react-native"

type Props = {
  // The customer's points in all their shops together
  points: number
  // Rewards and wheel prizes ready in all their shops
  readyCount: number
}

// Under the ring: the points of all shops together, then how many rewards are ready
export const HomeTotals = ({ points, readyCount }: Props) => (
  <View
    className="items-center"
    accessible
    accessibilityLabel={`${points} points in total, ${readyCount} ${readyCount === 1 ? "reward" : "rewards"} ready`}
  >
    <AppText weight="bold" className="text-[15px] leading-[20px]">
      Total points
    </AppText>
    <AppText
      weight="black"
      tabular
      numberOfLines={1}
      adjustsFontSizeToFit
      className="px-5 text-[40px] leading-[48px] tracking-[-1px]"
    >
      {points}
    </AppText>
    <View className="mb-[10px] mt-[2px] h-[2.5px] w-11 rounded-full bg-ink" />
    <AppText weight="bold" className="text-[15px] leading-[20px]">
      Rewards ready
    </AppText>
    <View
      className={`mt-[6px] min-h-[40px] min-w-[84px] items-center justify-center rounded-full px-5 py-1 ${
        readyCount > 0 ? "bg-leaf-soft" : "bg-sunk"
      }`}
    >
      <AppText weight="black" tabular className="pt-[2px] text-[18px] leading-[24px]">
        {readyCount}
      </AppText>
    </View>
  </View>
)
