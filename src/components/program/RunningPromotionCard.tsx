import { PromotionPicture } from "@/components/program/PromotionPicture"
import { AppText } from "@/components/ui/AppText"
import { Card } from "@/components/ui/Card"
import { colors } from "@/constants/colors"
import { Promotion } from "@/types"
import { dayAndTime } from "@/utils/program"
import { multiplierName } from "@/utils/promotions"
import { formatDuration, formatTime, isSameDay, timeZoneLabel } from "@/utils/time"
import { Ionicons } from "@expo/vector-icons"
import { View } from "react-native"

type Props = {
  promotion: Promotion
  now: Date
  timeZone: string
  onPress: () => void
}

// The yellow card of the promotion running now, with its badge and the time left
export const RunningPromotionCard = ({ promotion, now, timeZone, onPress }: Props) => {
  const end = new Date(promotion.ends_at)
  const endText = isSameDay(end, now, timeZone) ? `at ${formatTime(end, timeZone)}` : dayAndTime(end, now, timeZone)
  const name = multiplierName(promotion.multiplier)
  const left = formatDuration(end.getTime() - now.getTime())

  return (
    <Card
      onPress={onPress}
      accessibilityLabel={`${name} are on, ${left} left`}
      className="mx-4 mt-4 bg-sun px-[18px] pb-[18px] pt-4"
    >
      <View className="flex-row items-center gap-3">
        <PromotionPicture multiplier={promotion.multiplier} size={72} />
        <View className="min-w-0 flex-1">
          <AppText weight="black" numberOfLines={2} className="text-[22px] leading-[26px]">
            {name} are on
          </AppText>
          <AppText numberOfLines={1} className="mt-[2px] text-[14px]">
            Ends {endText}
            {timeZoneLabel(timeZone)}
          </AppText>
        </View>
        <Ionicons name="chevron-forward" size={22} color={colors.ink} />
      </View>
      <View className="mt-3 flex-row items-baseline gap-2 rounded-full bg-surface px-4 py-2">
        <AppText weight="black" tabular numberOfLines={1} className="shrink text-[22px] leading-[30px]">
          {left}
        </AppText>
        <AppText weight="bold" className="text-[15px]">
          left
        </AppText>
      </View>
    </Card>
  )
}
