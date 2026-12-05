import { AppText } from "@/components/ui/AppText"
import { Card } from "@/components/ui/Card"
import { Chip } from "@/components/ui/Chip"
import { PictureBadge } from "@/components/ui/PictureBadge"
import { Tile } from "@/components/ui/Tile"
import { Reward, RewardProgress } from "@/types"
import { rewardDrawing } from "@/utils/drawings"
import { describeReward } from "@/utils/rewards"
import { View } from "react-native"

type Props = {
  reward: Reward
  // Missing when the reward is paused
  progress: RewardProgress | undefined
}

// Where the customer stands, in one short line
const statusNote = (progress: RewardProgress | undefined) => {
  if (!progress) return "Paused. Customers do not see it."
  if (progress.isFinished) return "Already given. It works only once."
  if (progress.unit === "points" && !progress.isReady) {
    const left = progress.target - progress.current
    return `${left} ${left === 1 ? "point" : "points"} to go`
  }
  return null
}

// A reward that is not a purchase card: its name, what it gives, and whether it is ready
export const RewardSummaryCard = ({ reward, progress }: Props) => {
  const note = statusNote(progress)
  const ready = !!progress?.isReady && !progress.isFinished

  return (
    <Card className="items-start px-[22px] pb-[26px] pt-6">
      <View className="w-full flex-row items-center justify-between">
        {reward.config.image_path ? (
          <Tile icon="gift-outline" size="l" imageUri={reward.config.image_path} />
        ) : (
          <PictureBadge name={rewardDrawing(reward)} size={64} />
        )}
        {ready && <Chip label="Ready" tone="leaf" />}
      </View>
      <AppText weight="black" numberOfLines={3} className="mt-5 text-[28px] leading-[32px] tracking-[-0.4px]">
        {reward.title}
      </AppText>
      <AppText className="mt-[6px] text-ink-2">{reward.description || describeReward(reward)}</AppText>
      {note && (
        <AppText weight="bold" className="mt-4">
          {note}
        </AppText>
      )}
    </Card>
  )
}
