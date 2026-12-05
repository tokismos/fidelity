import { EmptyState } from "@/components/EmptyState"
import { ErrorView } from "@/components/ErrorView"
import { LoadingView } from "@/components/LoadingView"
import { RewardActionsSheet } from "@/components/program/RewardActionsSheet"
import { RewardRow } from "@/components/program/RewardRow"
import { Button } from "@/components/ui/Button"
import { ListCard } from "@/components/ui/ListCard"
import { Screen } from "@/components/ui/Screen"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { useGetRewards } from "@/hooks/useGetRewards"
import { Reward } from "@/types"
import { rewardPoints } from "@/utils/program"
import { router } from "expo-router"
import { useState } from "react"
import { RefreshControl } from "react-native"

type Props = {
  storeId: string
}

// The store's rewards: points rewards from the cheapest to the most expensive, then cards and offers
export const ProgramRewards = ({ storeId }: Props) => {
  const rewards = useGetRewards({ storeId, activeOnly: false })
  const [selected, setSelected] = useState<Reward | null>(null)
  const [isSheetOpen, setIsSheetOpen] = useState(false)

  if (rewards.isLoading) return <LoadingView />
  if (rewards.error) return <ErrorView message={rewards.error.message} onRetry={() => rewards.refetch()} />

  const all = rewards.data ?? []
  const pointsRewards = all
    .flatMap((reward) => {
      const points = rewardPoints(reward)
      return points === null ? [] : [{ reward, points }]
    })
    .sort((a, b) => a.points - b.points)
  const offers = all.filter((reward) => rewardPoints(reward) === null)

  const open = (reward: Reward) => {
    setSelected(reward)
    setIsSheetOpen(true)
  }

  return (
    <Screen
      scroll
      refreshControl={<RefreshControl refreshing={rewards.isRefetching} onRefresh={() => void rewards.refetch()} />}
      footer={<Button title="New reward" icon="add" onPress={() => router.push("/admin/newReward")} />}
    >
      {all.length === 0 && <EmptyState mascot="no-rewards" title="No rewards yet" message="Create your first one." />}

      {pointsRewards.length > 0 && (
        <>
          <SectionTitle title="Points rewards" />
          <ListCard className="mx-4">
            {pointsRewards.map(({ reward }) => (
              <RewardRow key={reward.id} reward={reward} onPress={() => open(reward)} />
            ))}
          </ListCard>
        </>
      )}

      {offers.length > 0 && (
        <>
          <SectionTitle title="Cards and offers" />
          <ListCard className="mx-4">
            {offers.map((reward) => (
              <RewardRow key={reward.id} reward={reward} onPress={() => open(reward)} />
            ))}
          </ListCard>
        </>
      )}

      <RewardActionsSheet
        visible={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        reward={all.find((reward) => reward.id === selected?.id) ?? selected}
      />
    </Screen>
  )
}
