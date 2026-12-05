import { AppText } from "@/components/ui/AppText"
import { Card } from "@/components/ui/Card"
import { colors } from "@/constants/colors"
import { Ionicons } from "@expo/vector-icons"
import { View } from "react-native"

type Props = {
  // The customer's points now
  points: number
  // What the reward costs
  cost: number
}

// The points before and after giving a points reward, side by side
export const PointsChangeCard = ({ points, cost }: Props) => (
  <Card className="px-4 pt-5">
    <View className="flex-row items-center">
      <View className="min-w-0 flex-1 items-center">
        <AppText
          weight="black"
          tabular
          numberOfLines={1}
          adjustsFontSizeToFit
          className="text-[32px] leading-[38px] text-ink-3"
        >
          {points}
        </AppText>
        <AppText className="mt-1 text-[13px] text-ink-2">points now</AppText>
      </View>
      <Ionicons name="arrow-forward" size={22} color={colors.ink3} />
      <View className="min-w-0 flex-1 items-center">
        <AppText weight="black" tabular numberOfLines={1} adjustsFontSizeToFit className="text-[32px] leading-[38px]">
          {points - cost}
        </AppText>
        <AppText className="mt-1 text-[13px] text-ink-2">points after</AppText>
      </View>
    </View>
    <View className="mt-4 border-t-[1.5px] border-line pb-4 pt-[14px]">
      <AppText className="text-center">
        <AppText weight="bold" tabular className="text-[14px]">
          {cost}
        </AppText>{" "}
        points will be taken
      </AppText>
    </View>
  </Card>
)
