import { ShopNextLine } from "@/components/customer/ShopNextLine"
import { AppText } from "@/components/ui/AppText"
import { Card } from "@/components/ui/Card"
import { Chip } from "@/components/ui/Chip"
import { NumberTag } from "@/components/ui/NumberTag"
import { PictureBadge } from "@/components/ui/PictureBadge"
import { ProgressBar } from "@/components/ui/ProgressBar"
import { PurchaseDots } from "@/components/ui/PurchaseDots"
import { Promotion, StoreOverview } from "@/types"
import { shopSummary } from "@/utils/customerRewards"
import { shopDrawing, shopTone } from "@/utils/drawings"
import { multiplierName } from "@/utils/promotions"
import { describeReward } from "@/utils/rewards"
import { View } from "react-native"

type Props = {
  overview: StoreOverview
  // Place in the list, picks the shop color
  index: number
  // Wheel prizes waiting in this shop
  prizeCount: number
  // The promotion running now in this shop
  promotion: Promotion | undefined
  onPress: () => void
}

// A customer's card in one shop: its picture in the shop color, what comes next and the points on a yellow tag.
// The card turns green when a reward is ready.
export const ShopRow = ({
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
  const card = summary.kind === "card" ? summary.card : undefined

  const line = (() => {
    if (ready > 0) {
      return (
        <AppText weight="bold" numberOfLines={1} className="text-[14px] leading-[19px] text-leaf-ink">
          {ready === 1 ? "Reward ready" : `${ready} rewards ready`}
        </AppText>
      )
    }
    switch (summary.kind) {
      case "points":
        return next ? <ShopNextLine count={next.progress.target - points} text={` to ${next.reward.title}`} /> : null
      case "card": {
        const remaining = summary.card.progress.target - summary.card.progress.current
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
      accessibilityLabel={`${store.name}, ${
        card ? `${card.progress.current} of ${card.progress.target} purchases` : `${points} points`
      }${ready > 0 ? `, ${ready === 1 ? "1 reward" : `${ready} rewards`} ready` : ""}`}
      className={`p-[14px] ${ready > 0 ? "border-[1.5px] border-leaf-bright bg-leaf-soft" : ""}`}
    >
      <View className="flex-row items-center gap-3">
        <PictureBadge name={shopDrawing(store.picture)} tone={shopTone(index)} size={52} />
        <View className="min-w-0 flex-1">
          <AppText weight="bold" numberOfLines={1} className="text-[17px] leading-[22px]">
            {store.name}
          </AppText>
          {line}
        </View>
        <NumberTag value={card ? `${card.progress.current}/${card.progress.target}` : points} />
      </View>

      {promotion && (
        <View className="mt-[10px] flex-row">
          <Chip label={multiplierName(promotion.multiplier)} tone="sun" icon="flash-outline" />
        </View>
      )}

      {card && (
        <View className="mt-[10px]">
          <PurchaseDots total={card.progress.target} filled={card.progress.current} size="m" />
        </View>
      )}

      {next && ready === 0 && (
        <View className="mt-3">
          <ProgressBar
            value={next.progress.target > 0 ? points / next.progress.target : 1}
            accessibilityLabel={`${points} of ${next.progress.target} points`}
          />
        </View>
      )}
    </Card>
  )
}
