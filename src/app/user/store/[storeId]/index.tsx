import { CodeSheet } from "@/components/customer/CodeSheet"
import { ShopHero } from "@/components/customer/ShopHero"
import { ShopPoints } from "@/components/customer/ShopPoints"
import { ShopTiles } from "@/components/customer/ShopTiles"
import { StoreExtras } from "@/components/customer/StoreExtras"
import { StorePath } from "@/components/customer/StorePath"
import { WheelBanner } from "@/components/customer/WheelBanner"
import { ErrorView } from "@/components/ErrorView"
import { LoadingView } from "@/components/LoadingView"
import { PromotionChip } from "@/components/PromotionChip"
import { AppText } from "@/components/ui/AppText"
import { Button } from "@/components/ui/Button"
import { Screen } from "@/components/ui/Screen"
import { useAuth } from "@/hooks/useAuth"
import { useCustomerRewards } from "@/hooks/useCustomerRewards"
import { useGetPromotions } from "@/hooks/useGetPromotions"
import { useGetUserStores } from "@/hooks/useGetUserStores"
import { useGetWheelSlices } from "@/hooks/useGetWheelSlices"
import { useGetWheelSpins } from "@/hooks/useGetWheelSpins"
import { useNow } from "@/hooks/useNow"
import { shopDrawing } from "@/utils/drawings"
import { buildPath } from "@/utils/path"
import { activePromotion } from "@/utils/promotions"
import { isWheelReady, nextSpinAt, spinWaitLabel } from "@/utils/wheel"
import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { RefreshControl, ScrollView, View } from "react-native"

export default function UserStore() {
  const { storeId } = useLocalSearchParams<{ storeId: string }>()
  const { userId } = useAuth()
  const now = useNow()
  const [isCodeOpen, setIsCodeOpen] = useState(false)

  const { data: userStores } = useGetUserStores()
  const customer = useCustomerRewards({ userId, storeId })
  const promotions = useGetPromotions({ storeIds: [storeId] })
  const wheelSlices = useGetWheelSlices({ storeId })
  const wheelSpins = useGetWheelSpins({ userId, storeId })

  if (customer.isLoading) return <LoadingView />
  if (customer.error) return <ErrorView message={customer.error.message} />

  const store = userStores?.find((userStore) => userStore.store.id === storeId)?.store
  const spins = wheelSpins.data ?? []
  const path = buildPath({ items: customer.items, points: customer.points, prizes: spins })
  const promotion = activePromotion(promotions.data ?? [], storeId, now)

  const hasWheel = isWheelReady(wheelSlices.data)
  const waitLabel = spinWaitLabel(nextSpinAt(spins), now)
  const canSpin = hasWheel && !waitLabel
  const prizeCount = path.prizes.length
  const prizesLine = prizeCount > 0 ? `${prizeCount} ${prizeCount === 1 ? "prize" : "prizes"} waiting` : null
  const wheelTileLine = canSpin ? prizesLine : (prizesLine ?? waitLabel)

  const openReward = (rewardId: string) => router.push({ pathname: "/user/reward/[rewardId]", params: { rewardId } })
  const openWheel = () => router.push({ pathname: "/user/wheel/[storeId]", params: { storeId } })
  const openHistory = () => router.push({ pathname: "/user/store/[storeId]/history", params: { storeId } })
  const refresh = () => {
    Promise.all([customer.refetch(), promotions.refetch(), wheelSlices.refetch(), wheelSpins.refetch()])
  }

  return (
    <Screen
      edges={["bottom"]}
      footer={<Button title="Show my code" icon="qr-code-outline" onPress={() => setIsCodeOpen(true)} />}
    >
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-4 pb-6"
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={customer.isRefetching} onRefresh={refresh} />}
      >
        <View>
          <ShopHero picture={shopDrawing(store?.picture)} />
          {!!store?.name && (
            <AppText
              weight="black"
              numberOfLines={2}
              accessibilityRole="header"
              className="mt-2 px-6 text-center text-[30px] leading-[35px] tracking-[-0.4px]"
            >
              {store.name}
            </AppText>
          )}
          <ShopPoints points={customer.points} />
          {promotion && (
            <View className="mt-1 items-center">
              <PromotionChip promotion={promotion} timeZone={store?.timezone ?? null} now={now} />
            </View>
          )}
        </View>
        {canSpin && <WheelBanner onPress={openWheel} />}
        <StorePath path={path} points={customer.points} onOpenReward={openReward} />
        <StoreExtras cards={path.cards} offers={path.offers} prizes={path.prizes} onOpenReward={openReward} />
        <ShopTiles hasWheel={hasWheel} wheelLine={wheelTileLine} onOpenHistory={openHistory} onOpenWheel={openWheel} />
      </ScrollView>
      <CodeSheet visible={isCodeOpen} onClose={() => setIsCodeOpen(false)} storeName={store?.name} />
    </Screen>
  )
}
