import { Chip } from "@/components/ui/Chip"
import { ListRow } from "@/components/ui/ListRow"
import { NumberTag } from "@/components/ui/NumberTag"
import { PictureBadge } from "@/components/ui/PictureBadge"
import { Reward } from "@/types"
import { rewardDrawing } from "@/utils/drawings"
import { rewardPoints } from "@/utils/program"
import { describeReward } from "@/utils/rewards"
import { View } from "react-native"

type Props = {
  reward: Reward
  onPress: () => void
}

// A reward in the owner's Program list: its picture, name, what it gives, and its points on a yellow tag.
// A paused reward says so and its tag turns grey.
export const RewardRow = ({ reward, onPress }: Props) => {
  const points = rewardPoints(reward)
  const paused = reward.status === "paused"
  const description = describeReward(reward)
  // Hidden when it only repeats the name, e.g. "10% off" under "10% off"
  const repeatsTitle = description.toLowerCase() === reward.title.trim().toLowerCase()

  return (
    <ListRow
      title={reward.title}
      subtitle={repeatsTitle ? undefined : description}
      leading={<PictureBadge name={rewardDrawing(reward)} size={48} />}
      trailing={
        (paused || points !== null) && (
          <View className="flex-row items-center gap-2">
            {paused && <Chip label="Paused" tone="soft" />}
            {points !== null && <NumberTag value={points} tone={paused ? "soft" : "sun"} />}
          </View>
        )
      }
      showChevron
      onPress={onPress}
      accessibilityLabel={`${reward.title}${points !== null ? `, ${points} points` : ""}${paused ? ", paused" : ""}`}
    />
  )
}
