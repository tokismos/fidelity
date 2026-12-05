import { GiveTarget } from "@/components/owner/GiveRewardSheet"
import { RewardGiveCard } from "@/components/owner/RewardGiveCard"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { PathModel } from "@/utils/path"
import { rewardDrawing } from "@/utils/drawings"
import { View } from "react-native"

type Props = {
  path: PathModel
  onGive: (target: GiveTarget) => void
}

// The points rewards of the owner's customer screen, two by two: everything ready to give first,
// then prizes won on the wheel, then the next reward the customer is saving for
export const CustomerRewards = ({ path, onGive }: Props) => {
  const readyCount = path.ready.length + path.prizes.length
  if (readyCount === 0 && !path.next) return null

  return (
    <View>
      <SectionTitle title={readyCount > 0 ? "Rewards ready" : "Next reward"} />
      <View className="mx-[10px] flex-row flex-wrap">
        {path.ready.map((item) => (
          <View key={item.reward.id} className="w-1/2 p-[6px]">
            <RewardGiveCard
              picture={rewardDrawing(item.reward)}
              title={item.reward.title}
              cost={item.progress.target}
              caption="Tap to give"
              ready
              onPress={() => onGive({ kind: "reward", item })}
            />
          </View>
        ))}
        {path.prizes.map((prize) => (
          <View key={prize.id} className="w-1/2 p-[6px]">
            <RewardGiveCard
              picture={prize.reward ? rewardDrawing(prize.reward) : "wheel"}
              title={prize.reward?.title ?? "Prize"}
              caption="Won on the wheel"
              ready
              onPress={() => onGive({ kind: "prize", prize })}
            />
          </View>
        ))}
        {path.next && (
          <View className="w-1/2 p-[6px]">
            <RewardGiveCard
              picture={rewardDrawing(path.next.reward)}
              title={path.next.reward.title}
              cost={path.next.progress.target}
              caption={`${path.pointsToGo} ${path.pointsToGo === 1 ? "point" : "points"} to go`}
              ready={false}
            />
          </View>
        )}
      </View>
    </View>
  )
}
