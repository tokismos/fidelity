import { ShopNextLine } from "@/components/customer/ShopNextLine"
import { Drawing } from "@/components/drawings/Drawing"
import { Sparks } from "@/components/drawings/Sparks"
import { AppText } from "@/components/ui/AppText"
import { Card } from "@/components/ui/Card"
import { Chip } from "@/components/ui/Chip"
import { ProgressBar } from "@/components/ui/ProgressBar"
import { PurchaseDots } from "@/components/ui/PurchaseDots"
import { colors } from "@/constants/colors"
import { PASTEL_CLASS } from "@/constants/drawings"
import { Promotion, StoreOverview } from "@/types"
import { shopSummary } from "@/utils/customerRewards"
import { pastelTone, shopDrawing } from "@/utils/drawings"
import { multiplierName } from "@/utils/promotions"
import { describeReward } from "@/utils/rewards"
import { View } from "react-native"

type Props = {
  overview: StoreOverview
  // Place in the list, picks the card color
  index: number
  // Wheel prizes waiting in this shop
  prizeCount: number
  // The promotion running now in this shop
  promotion: Promotion | undefined
  onPress: () => void
}

// A customer's card in one shop: a pastel card with the points, the shop drawing and what comes next
export const ShopCard = ({
  overview: { userStore, items, readyCount },
  index,
  prizeCount,
  promotion,
  onPress,
}: Props) => {
  const { store, points } = userStore
  const summary = shopSummary(items)
  const ready = readyCount + prizeCount
  const next = summary.kind === "points" ? summary.next : undefined

  const line = (() => {
    switch (summary.kind) {
      case "points": {
        const { reached } = summary
        if (next)
          return <ShopNextLine count={next.progress.target - points} text={` to ${next.reward.title}`} centered />
        if (reached) return <ShopNextLine text={`${reached.reward.title} is ready`} />
        return null
      }
      case "card": {
        const { reward, progress } = summary.card
        if (progress.isReady) return <ShopNextLine text={`${reward.title} is ready`} />
        const remaining = progress.target - progress.current
        return (
          <ShopNextLine count={remaining} text={` more ${remaining === 1 ? "purchase" : "purchases"}, then 1 free`} />
        )
      }
      case "none":
        return summary.offer ? <ShopNextLine text={describeReward(summary.offer.reward)} /> : null
    }
  })()

  return (
    <Card
      onPress={onPress}
      accessibilityLabel={`${store.name}, ${points} points`}
      className={`p-[18px] ${PASTEL_CLASS[pastelTone(index)]}`}
    >
      <View className="flex-row items-center gap-2">
        <View className="min-w-0 flex-1 items-start gap-1">
          <AppText weight="bold" numberOfLines={2} className="text-[22px] leading-[26px]">
            {store.name}
          </AppText>
          {promotion && <Chip label={multiplierName(promotion.multiplier)} tone="sun" icon="flash-outline" />}
          {summary.kind === "card" ? (
            <AppText weight="black" tabular className="text-[44px] leading-[50px] tracking-[-1px]">
              {summary.card.progress.current}
              <AppText weight="bold" className="text-[20px] tracking-normal">
                {" of "}
              </AppText>
              {summary.card.progress.target}
              <AppText weight="bold" className="text-[20px] tracking-normal">
                {" purchases"}
              </AppText>
            </AppText>
          ) : (
            <AppText weight="black" tabular className="text-[44px] leading-[50px] tracking-[-1px]">
              {points}
              <AppText weight="bold" className="text-[20px] tracking-normal">
                {points === 1 ? " point" : " points"}
              </AppText>
            </AppText>
          )}
        </View>
        <View className="pr-[6px] pt-[6px]">
          <Drawing name={shopDrawing(store.picture)} size={92} />
          <View className="absolute right-0 top-0">
            <Sparks side="right" size={18} color={colors.ink} />
          </View>
        </View>
      </View>

      {summary.kind === "card" && (
        <View className="mt-3">
          <PurchaseDots total={summary.card.progress.target} filled={summary.card.progress.current} size="m" />
        </View>
      )}

      {ready > 0 ? (
        <View className="mt-3 h-[34px] flex-row items-center self-start rounded-full bg-leaf-soft px-4">
          <AppText weight="bold" className="text-[16px] text-ink">
            {ready === 1 ? "Reward ready" : `${ready} rewards ready`}
          </AppText>
        </View>
      ) : next ? (
        <View className="mt-3 gap-2">
          <ProgressBar
            value={next.progress.target > 0 ? points / next.progress.target : 1}
            accessibilityLabel={`${points} of ${next.progress.target} points`}
          />
          {line}
        </View>
      ) : (
        line && <View className="mt-[10px]">{line}</View>
      )}
    </Card>
  )
}
