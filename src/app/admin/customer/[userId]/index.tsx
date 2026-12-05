import { ErrorView } from "@/components/ErrorView"
import { LoadingView } from "@/components/LoadingView"
import { ActionToast } from "@/components/owner/ActionToast"
import { CircleAction } from "@/components/owner/CircleAction"
import { CustomerCards } from "@/components/owner/CustomerCards"
import { CustomerHeader } from "@/components/owner/CustomerHeader"
import { CustomerRewards } from "@/components/owner/CustomerRewards"
import { GiveRewardSheet, GiveTarget, giveTargetTitle } from "@/components/owner/GiveRewardSheet"
import { NewCustomerView } from "@/components/owner/NewCustomerView"
import { PointsEntry } from "@/components/owner/PointsEntry"
import { RemovePointsSheet } from "@/components/owner/RemovePointsSheet"
import { PromotionChip } from "@/components/PromotionChip"
import { NavBar } from "@/components/ui/NavBar"
import { Screen } from "@/components/ui/Screen"
import { useAddCustomer } from "@/hooks/useAddCustomer"
import { useCustomerRewards } from "@/hooks/useCustomerRewards"
import { useGetPromotions } from "@/hooks/useGetPromotions"
import { useGetStore } from "@/hooks/useGetStore"
import { useGetWheelSpins } from "@/hooks/useGetWheelSpins"
import { useGiveReward } from "@/hooks/useGiveReward"
import { useGiveWheelPrize } from "@/hooks/useGiveWheelPrize"
import { useNow } from "@/hooks/useNow"
import { useUndoToast } from "@/hooks/useUndoToast"
import { useUpdatePoints } from "@/hooks/useUpdatePoints"
import { OperationType } from "@/types"
import { buildPath } from "@/utils/path"
import { activePromotion } from "@/utils/promotions"
import { customerName } from "@/utils/text"
import * as Haptics from "expo-haptics"
import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { Alert, RefreshControl, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

export default function Customer() {
  const { userId } = useLocalSearchParams<{ userId: string }>()
  const [isRemoveOpen, setIsRemoveOpen] = useState(false)
  const [giveTarget, setGiveTarget] = useState<GiveTarget | null>(null)
  const insets = useSafeAreaInsets()

  const store = useGetStore()
  const storeId = store.data?.id
  const customer = useCustomerRewards({ userId, storeId })
  const spins = useGetWheelSpins({ userId, storeId })
  const now = useNow()
  const promotions = useGetPromotions({ storeIds: storeId ? [storeId] : [] })
  const promotion = storeId ? activePromotion(promotions.data ?? [], storeId, now) : undefined
  const multiplier = promotion?.multiplier ?? 1

  const { updatePoints, isPending: isUpdatingPoints } = useUpdatePoints()
  const { giveReward, isPending: isGivingReward } = useGiveReward()
  const { giveWheelPrize, isPending: isGivingPrize } = useGiveWheelPrize()
  const { addCustomer, isPending: isAddingCustomer } = useAddCustomer()
  const { toast, showAction, showMessage, hideToast } = useUndoToast({ userId, storeId, multiplier })

  if (store.isLoading || customer.isLoading) return <LoadingView />
  if (store.error || customer.error) {
    return (
      <ErrorView
        message={(store.error ?? customer.error)?.message}
        onRetry={() => Promise.all([store.refetch(), customer.refetch()])}
      />
    )
  }

  const storeName = store.data?.name ?? "your store"
  const showError = (error: Error) => Alert.alert("Could not save this", error.message)

  if (!customer.membership) {
    return (
      <NewCustomerView
        storeName={storeName}
        isPending={isAddingCustomer}
        onAdd={() =>
          addCustomer(
            { userId, storeId },
            { onError: () => Alert.alert("Could not add customer", "This code is not linked to an account.") },
          )
        }
      />
    )
  }

  const name = customerName(customer.membership.profile)
  const path = buildPath({ items: customer.items, points: customer.points, prizes: spins.data ?? [] })

  const changePoints = (amount: number, operationType: Extract<OperationType, "add" | "subtract">) => {
    const save = () =>
      updatePoints(
        { userId, storeId, amount, operationType },
        {
          onSuccess: (result) => {
            setIsRemoveOpen(false)
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
            if (result) showAction({ kind: "points", operation: operationType, amount: result.amount })
          },
          onError: showError,
        },
      )

    // During a promotion removed points cannot be put back, so ask first
    if (operationType === "subtract" && promotion) {
      Alert.alert("Remove points", "This cannot be undone while a promotion is running.", [
        { text: "Cancel", style: "cancel" },
        { text: "Remove", style: "destructive", onPress: save },
      ])
      return
    }
    save()
  }

  const give = (target: GiveTarget) => {
    const done = {
      onSuccess: () => {
        setGiveTarget(null)
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
        showMessage(`${giveTargetTitle(target)} given.`)
      },
      onError: showError,
    }
    if (target.kind === "prize") return giveWheelPrize({ spinId: target.prize.id, userId }, done)
    giveReward({ userId, rewardId: target.item.reward.id }, done)
  }

  const refresh = () => {
    Promise.all([customer.refetch(), spins.refetch(), promotions.refetch()])
  }

  return (
    <View className="flex-1 bg-ground">
      <NavBar
        title="Customer"
        trailing={
          promotion && <PromotionChip promotion={promotion} timeZone={store.data?.timezone ?? null} now={now} />
        }
      />
      <Screen
        scroll
        edges={["bottom"]}
        refreshControl={<RefreshControl refreshing={customer.isRefetching} onRefresh={refresh} />}
      >
        <CustomerHeader name={name} email={customer.membership.profile?.email} points={customer.points} />
        <PointsEntry
          multiplier={multiplier}
          // The remove sheet has its own busy button
          isPending={isUpdatingPoints && !isRemoveOpen}
          onSubmit={(amount) => changePoints(amount, "add")}
        />
        <View className="mx-4 mt-5 flex-row justify-center gap-6 border-b-[1.5px] border-line pb-5">
          <CircleAction
            icon="time-outline"
            label="History"
            onPress={() => router.push({ pathname: "/admin/customer/[userId]/history", params: { userId } })}
          />
          <CircleAction
            icon="remove"
            label="Remove"
            accessibilityLabel="Remove points"
            onPress={() => setIsRemoveOpen(true)}
          />
        </View>
        <CustomerRewards path={path} onGive={setGiveTarget} />
        <CustomerCards
          cards={path.cards}
          offers={path.offers}
          onGive={setGiveTarget}
          onOpenCard={(item) =>
            router.push({
              pathname: "/admin/customer/[userId]/reward/[rewardId]",
              params: { userId, rewardId: item.reward.id },
            })
          }
        />
      </Screen>

      <ActionToast toast={toast} onHide={hideToast} bottom={Math.max(insets.bottom, 16)} />

      <RemovePointsSheet
        visible={isRemoveOpen}
        onClose={() => setIsRemoveOpen(false)}
        points={customer.points}
        isPending={isUpdatingPoints}
        onSubmit={(amount) => changePoints(amount, "subtract")}
      />
      <GiveRewardSheet
        target={giveTarget}
        onClose={() => setGiveTarget(null)}
        points={customer.points}
        isPending={giveTarget?.kind === "prize" ? isGivingPrize : isGivingReward}
        onGive={give}
      />
    </View>
  )
}
