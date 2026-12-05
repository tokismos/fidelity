import { giveReward } from "@/api/giveReward"
import { queryKeys } from "@/hooks/queryKeys"
import { useGetStore } from "@/hooks/useGetStore"
import { useSyncWalletCard } from "@/hooks/useSyncWalletCard"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export const useGiveReward = () => {
  const queryClient = useQueryClient()
  const store = useGetStore()
  const { syncWalletCard } = useSyncWalletCard()

  const mutation = useMutation({
    mutationFn: giveReward,
    onSuccess: (_data, { userId }) => {
      // Only the shop owner does this, so the card is in the owner's shop
      syncWalletCard({ userId, storeId: store.data?.id })
      return Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.userStores.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.customers.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.history.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.progress.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.givenRewards.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.store.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.todayStats.all }),
      ])
    },
  })

  return { giveReward: mutation.mutate, ...mutation }
}
