import { CodeSheet } from "@/components/customer/CodeSheet"
import { RewardCard } from "@/components/customer/RewardCard"
import { EmptyState } from "@/components/EmptyState"
import { ErrorView } from "@/components/ErrorView"
import { LoadingView } from "@/components/LoadingView"
import { LargeTitle } from "@/components/ui/LargeTitle"
import { Screen } from "@/components/ui/Screen"
import { Segmented } from "@/components/ui/Segmented"
import { useStoreOverviews } from "@/hooks/useStoreOverviews"
import { useWaitingPrizes } from "@/hooks/useWaitingPrizes"
import { rewardTickets } from "@/utils/rewardTickets"
import { FlashList } from "@shopify/flash-list"
import { router } from "expo-router"
import { useState } from "react"
import { View } from "react-native"

type Tab = "ready" | "onTheWay"

export default function UserRewards() {
  const { storeIds, overviews, isLoading, error, refetch, isRefetching } = useStoreOverviews()
  const prizes = useWaitingPrizes({ storeIds })
  const [tab, setTab] = useState<Tab>("ready")
  const [codeVisible, setCodeVisible] = useState(false)
  // The shop of the ticket whose code was opened, kept while the sheet slides away
  const [codeStoreName, setCodeStoreName] = useState("")

  if (isLoading) return <LoadingView />
  if (error) return <ErrorView message={error.message} onRetry={refetch} />

  const tickets = rewardTickets(overviews, prizes.byStore)

  return (
    <Screen>
      <LargeTitle title="Rewards" />
      <View className="mx-4 mt-[10px]">
        <Segmented
          options={[
            { value: "ready", label: "Ready", count: tickets.ready.length },
            { value: "onTheWay", label: "On the way", count: tickets.onTheWay.length },
          ]}
          value={tab}
          onChange={setTab}
        />
      </View>
      <FlashList
        data={tab === "ready" ? tickets.ready : tickets.onTheWay}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 14, paddingBottom: 24 }}
        renderItem={({ item, index }) => (
          <View className={index > 0 ? "mt-[10px]" : ""}>
            <RewardCard
              ticket={item}
              onOpen={() => router.push({ pathname: "/user/reward/[rewardId]", params: { rewardId: item.rewardId } })}
              onShowCode={() => {
                setCodeStoreName(item.storeName)
                setCodeVisible(true)
              }}
            />
          </View>
        )}
        ListEmptyComponent={
          tab === "ready" ? (
            <EmptyState mascot="keep-collecting" title="Nothing ready yet" message="Keep collecting." />
          ) : (
            <EmptyState mascot="waiting" title="Nothing on the way" />
          )
        }
        onRefresh={() => Promise.all([refetch(), prizes.refetch()])}
        refreshing={isRefetching || prizes.isRefetching}
      />
      <CodeSheet visible={codeVisible} onClose={() => setCodeVisible(false)} storeName={codeStoreName} />
    </Screen>
  )
}
