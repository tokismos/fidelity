import { AppText } from "@/components/ui/AppText"
import { Card } from "@/components/ui/Card"
import { ProgressRing } from "@/components/ui/ProgressRing"
import { colors } from "@/constants/colors"
import { RewardProgress } from "@/types"
import { toGoLine } from "@/utils/customerRewards"
import { Ionicons } from "@expo/vector-icons"
import { ReactNode } from "react"
import { View } from "react-native"

type Props = {
  // null for a wheel prize: it is ready, whatever the points
  progress: RewardProgress | null
  // Line under the card when the reward is ready
  readyMessage: string
}

const RING_SIZE = 190

// Where the customer stands on a reward: ready, still to go, or already received, with what to do next under it
export const RewardStateCard = ({ progress, readyMessage }: Props) => {
  if (progress?.isFinished) {
    return (
      <Card className="mx-4 items-center gap-3 p-[22px]">
        <View className="h-[88px] w-[88px] items-center justify-center rounded-full bg-sunk">
          <Ionicons name="checkmark-done" size={44} color={colors.ink2} />
        </View>
        <AppText weight="bold" className="text-center text-[18px] text-ink-2">
          Already received
        </AppText>
      </Card>
    )
  }

  const isReady = !progress || progress.isReady
  const unitLabel = progress?.unit === "purchases" ? "purchases" : "points"
  const nextStep = progress?.unit === "purchases" ? "to add a purchase." : "to collect points."

  let picture: ReactNode
  if (isReady && progress?.unit === null) {
    // An offer with nothing to count
    picture = (
      <View
        accessible
        accessibilityLabel="Ready"
        className="h-[150px] w-[150px] items-center justify-center rounded-full bg-leaf-soft"
      >
        <Ionicons name="checkmark" size={84} color={colors.leaf} />
      </View>
    )
  } else if (isReady) {
    picture = (
      <ProgressRing value={1} size={RING_SIZE} accessibilityLabel="Ready">
        <Ionicons name="checkmark" size={96} color={colors.leaf} />
      </ProgressRing>
    )
  } else {
    picture = (
      <ProgressRing
        value={progress.target > 0 ? progress.current / progress.target : 0}
        size={RING_SIZE}
        accessibilityLabel={`${progress.current} of ${progress.target} ${unitLabel}`}
      >
        <AppText weight="black" tabular className="text-[44px] leading-[50px]">
          {progress.current}
        </AppText>
        <AppText weight="bold" tabular className="text-[22px] leading-[26px]">
          of {progress.target}
        </AppText>
      </ProgressRing>
    )
  }

  return (
    <View className="gap-4">
      <Card className="mx-4 items-center gap-4 p-[22px]">
        {picture}
        <View className="h-10 justify-center rounded-full bg-leaf-soft px-5">
          <AppText weight="bold" className="text-[18px]">
            {isReady ? "Ready" : toGoLine(progress)}
          </AppText>
        </View>
      </Card>
      <AppText className="mx-6 text-center text-[17px]">
        {isReady ? readyMessage : `Show your code at the counter ${nextStep}`}
      </AppText>
    </View>
  )
}
