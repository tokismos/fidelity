import { CodeSheet } from "@/components/customer/CodeSheet"
import { HomeTop } from "@/components/customer/HomeTop"
import { ShopRow } from "@/components/customer/ShopRow"
import { EmptyState } from "@/components/EmptyState"
import { ErrorView } from "@/components/ErrorView"
import { LoadingView } from "@/components/LoadingView"
import { Button } from "@/components/ui/Button"
import { Screen } from "@/components/ui/Screen"
import { useAuth } from "@/hooks/useAuth"
import { useGetProfile } from "@/hooks/useGetProfile"
import { useGetPromotions } from "@/hooks/useGetPromotions"
import { useNow } from "@/hooks/useNow"
import { useStoreOverviews } from "@/hooks/useStoreOverviews"
import { useWaitingPrizes } from "@/hooks/useWaitingPrizes"
import { activePromotion } from "@/utils/promotions"
import { customerName } from "@/utils/text"
import { FlashList } from "@shopify/flash-list"
import { router } from "expo-router"
import { useState } from "react"
import { View } from "react-native"

export default function UserHome() {
  const { storeIds, overviews, isLoading, error, refetch, isRefetching } = useStoreOverviews()
  const now = useNow()
  const promotions = useGetPromotions({ storeIds })
  const prizes = useWaitingPrizes({ storeIds })
  const { email } = useAuth()
  const { data: profile } = useGetProfile()
  const [isCodeOpen, setIsCodeOpen] = useState(false)
  const firstName = customerName(profile ?? { email }).split(/\s+/)[0]

  if (isLoading) return <LoadingView />
  if (error) return <ErrorView message={error.message} onRetry={refetch} />

  const prizeCount = (storeId: string) => prizes.byStore[storeId]?.length ?? 0
  const readyCount = overviews.reduce(
    (sum, overview) => sum + overview.readyCount + prizeCount(overview.userStore.store.id),
    0,
  )

  return (
    <Screen>
      <FlashList
        data={overviews}
        keyExtractor={(item) => item.userStore.id}
        contentContainerStyle={{ paddingBottom: 24 }}
        ListHeaderComponent={
          <HomeTop
            firstName={firstName}
            overviews={overviews}
            readyCount={readyCount}
            onShowCode={() => setIsCodeOpen(true)}
          />
        }
        ItemSeparatorComponent={() => <View className="h-[10px]" />}
        renderItem={({ item, index }) => (
          <View className="px-4">
            <ShopRow
              overview={item}
              index={index}
              prizeCount={prizeCount(item.userStore.store.id)}
              promotion={activePromotion(promotions.data ?? [], item.userStore.store.id, now)}
              onPress={() =>
                router.push({ pathname: "/user/store/[storeId]", params: { storeId: item.userStore.store.id } })
              }
            />
          </View>
        )}
        ListEmptyComponent={
          <View className="px-4">
            <EmptyState
              mascot="no-cards"
              title="No cards yet"
              message="Show your code in a shop to get your first card."
            />
            <Button title="Show my code" icon="qr-code-outline" onPress={() => setIsCodeOpen(true)} />
          </View>
        }
        onRefresh={() => Promise.all([refetch(), promotions.refetch(), prizes.refetch()])}
        refreshing={isRefetching || promotions.isRefetching || prizes.isRefetching}
      />
      <CodeSheet visible={isCodeOpen} onClose={() => setIsCodeOpen(false)} />
    </Screen>
  )
}
