import { GiveTarget } from "@/components/owner/GiveRewardSheet"
import { Chip } from "@/components/ui/Chip"
import { ListCard } from "@/components/ui/ListCard"
import { ListRow } from "@/components/ui/ListRow"
import { PictureBadge } from "@/components/ui/PictureBadge"
import { PurchaseDots } from "@/components/ui/PurchaseDots"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { RewardWithProgress } from "@/types"
import { rewardDrawing } from "@/utils/drawings"
import { describeReward } from "@/utils/rewards"
import { View } from "react-native"

type Props = {
  // Buy N get 1 cards
  cards: RewardWithProgress[]
  // Free with a purchase offers
  offers: RewardWithProgress[]
  onOpenCard: (item: RewardWithProgress) => void
  onGive: (target: GiveTarget) => void
}

// The rewards that do not use points: purchase cards and free with a purchase offers
export const CustomerCards = ({ cards, offers, onOpenCard, onGive }: Props) => {
  if (cards.length === 0 && offers.length === 0) return null

  return (
    <View>
      <SectionTitle title="Cards and offers" />
      <ListCard className="mx-4">
        {cards.map((item) => (
          <ListRow
            key={item.reward.id}
            title={item.reward.title}
            leading={<PictureBadge name={rewardDrawing(item.reward)} size={48} />}
            detail={<PurchaseDots total={item.progress.target} filled={item.progress.current} />}
            trailing={item.progress.isReady ? <Chip label="Ready" tone="leaf" /> : undefined}
            showChevron
            onPress={() => onOpenCard(item)}
            accessibilityLabel={`${item.reward.title}, ${item.progress.current} of ${item.progress.target} purchases`}
          />
        ))}
        {offers.map((item) => (
          <ListRow
            key={item.reward.id}
            title={item.reward.title}
            subtitle={describeReward(item.reward)}
            leading={<PictureBadge name={rewardDrawing(item.reward)} size={48} />}
            showChevron
            onPress={() => onGive({ kind: "reward", item })}
          />
        ))}
      </ListCard>
    </View>
  )
}
