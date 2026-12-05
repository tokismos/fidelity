import { RewardRow } from "@/components/customer/RewardRow"
import { Chip } from "@/components/ui/Chip"
import { ListCard } from "@/components/ui/ListCard"
import { NumberTag } from "@/components/ui/NumberTag"
import { ProgressBar } from "@/components/ui/ProgressBar"
import { PurchaseDots } from "@/components/ui/PurchaseDots"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { toGoLine } from "@/utils/customerRewards"
import { defaultRewardDrawing, rewardDrawing } from "@/utils/drawings"
import { PathModel, pathSteps } from "@/utils/path"
import { View } from "react-native"

type Props = {
  path: PathModel
  // The customer's points in the shop
  points: number
  onOpenReward: (rewardId: string) => void
}

// Every reward of a shop in one list: prizes won on the wheel, the points rewards from cheap to expensive
// (the closest one with a bar to it), the purchase cards and the free with a purchase offers.
// Nothing when the shop has no reward.
export const ShopRewardList = ({ path, points, onOpenReward }: Props) => {
  const prizes = path.prizes.filter((prize) => !!prize.reward_id)
  const steps = pathSteps(path)
  if (prizes.length === 0 && steps.length === 0 && path.cards.length === 0 && path.offers.length === 0) return null

  return (
    <View>
      <SectionTitle title="Rewards" />
      <ListCard className="mx-4">
        {prizes.map((prize) => {
          const rewardId = prize.reward_id
          if (!rewardId) return null
          return (
            <RewardRow
              key={prize.id}
              drawing={prize.reward ? rewardDrawing(prize.reward) : defaultRewardDrawing("FREE_ITEM")}
              title={prize.reward?.title ?? "Prize"}
              caption="Won on the wheel"
              isReady
              trailing={<Chip label="Ready" tone="leaf" />}
              onPress={() => onOpenReward(rewardId)}
            />
          )
        })}
        {steps.map((step) => {
          if (step.kind === "here") return null
          const { reward, progress } = step.item
          const isNext = reward.id === path.next?.reward.id
          return (
            <RewardRow
              key={reward.id}
              drawing={rewardDrawing(reward)}
              title={reward.title}
              caption={step.isReached ? "Ready to claim" : toGoLine(progress)}
              isReady={step.isReached}
              detail={
                isNext ? (
                  <ProgressBar
                    value={progress.target > 0 ? points / progress.target : 1}
                    accessibilityLabel={`${points} of ${progress.target} points`}
                  />
                ) : undefined
              }
              trailing={<NumberTag value={progress.target} unit="pts" tone={step.isReached ? "sun" : "soft"} />}
              accessibilityLabel={`${reward.title}, ${progress.target} points, ${
                step.isReached ? "ready" : toGoLine(progress)
              }`}
              onPress={() => onOpenReward(reward.id)}
            />
          )
        })}
        {path.cards.map(({ reward, progress }) => (
          <RewardRow
            key={reward.id}
            drawing={rewardDrawing(reward)}
            title={reward.title}
            caption={progress.isReady ? "Card full, 1 free" : toGoLine(progress)}
            isReady={progress.isReady}
            detail={<PurchaseDots total={progress.target} filled={progress.current} size="s" />}
            trailing={
              progress.isReady ? (
                <Chip label="Ready" tone="leaf" />
              ) : (
                <NumberTag value={`${progress.current}/${progress.target}`} tone="soft" />
              )
            }
            accessibilityLabel={`${reward.title}, ${progress.current} of ${progress.target} purchases`}
            onPress={() => onOpenReward(reward.id)}
          />
        ))}
        {path.offers.map(({ reward }) => (
          <RewardRow
            key={reward.id}
            drawing={rewardDrawing(reward)}
            title={reward.title}
            caption={
              reward.type === "FREE_ITEM_WITH_PURCHASE"
                ? `When you buy a ${reward.config.item_name}, no points`
                : undefined
            }
            onPress={() => onOpenReward(reward.id)}
          />
        ))}
      </ListCard>
    </View>
  )
}
