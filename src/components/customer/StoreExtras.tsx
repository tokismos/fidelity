import { Drawing } from "@/components/drawings/Drawing"
import { Chip } from "@/components/ui/Chip"
import { ListCard } from "@/components/ui/ListCard"
import { ListRow } from "@/components/ui/ListRow"
import { PurchaseDots } from "@/components/ui/PurchaseDots"
import { RewardWithProgress, WheelSpin } from "@/types"
import { defaultRewardDrawing, rewardDrawing } from "@/utils/drawings"

type Props = {
  cards: RewardWithProgress[]
  offers: RewardWithProgress[]
  // Rewards won on the wheel and not given yet
  prizes: WheelSpin[]
  onOpenReward: (rewardId: string) => void
}

const DRAWING_SIZE = 40

// Under the path: the purchase cards, the free with a purchase offers and the prizes won on the wheel
export const StoreExtras = ({ cards, offers, prizes, onOpenReward }: Props) => {
  const openPrizes = prizes.filter((prize) => !!prize.reward_id)
  if (cards.length === 0 && offers.length === 0 && openPrizes.length === 0) return null

  return (
    <ListCard className="mx-4">
      {cards.map(({ reward, progress }) => (
        <ListRow
          key={reward.id}
          title={reward.title}
          detail={<PurchaseDots total={progress.target} filled={progress.current} size="s" />}
          accessibilityLabel={`${reward.title}, ${progress.current} of ${progress.target} purchases`}
          leading={<Drawing name={rewardDrawing(reward)} size={DRAWING_SIZE} />}
          trailing={progress.isReady ? <Chip label="Ready" tone="leaf" /> : undefined}
          showChevron
          onPress={() => onOpenReward(reward.id)}
        />
      ))}
      {offers.map(({ reward }) => (
        <ListRow
          key={reward.id}
          title={reward.title}
          subtitle={
            reward.type === "FREE_ITEM_WITH_PURCHASE"
              ? `When you buy a ${reward.config.item_name}, no points`
              : undefined
          }
          leading={<Drawing name={rewardDrawing(reward)} size={DRAWING_SIZE} />}
          showChevron
          onPress={() => onOpenReward(reward.id)}
        />
      ))}
      {openPrizes.map((prize) => {
        const rewardId = prize.reward_id
        if (!rewardId) return null
        return (
          <ListRow
            key={prize.id}
            title={prize.reward?.title ?? "Prize"}
            subtitle="Won on the wheel"
            leading={
              <Drawing
                name={prize.reward ? rewardDrawing(prize.reward) : defaultRewardDrawing("FREE_ITEM")}
                size={DRAWING_SIZE}
              />
            }
            trailing={<Chip label="Ready" tone="leaf" />}
            showChevron
            onPress={() => onOpenReward(rewardId)}
          />
        )
      })}
    </ListCard>
  )
}
