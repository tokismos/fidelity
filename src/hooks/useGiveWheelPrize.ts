import { giveWheelPrize } from "@/api/giveWheelPrize"
import { queryKeys } from "@/hooks/queryKeys"
import { useGetStore } from "@/hooks/useGetStore"
import { useSyncWalletCard } from "@/hooks/useSyncWalletCard"
import { Id } from "@/types"
import { useMutation, useQueryClient } from "@tanstack/react-query"

type Variables = {
  spinId: Id
  // The customer who won the prize, to update their wallet card. The database only needs the spin.
  userId: Id
}

export const useGiveWheelPrize = () => {
  const queryClient = useQueryClient()
  const store = useGetStore()
  const { syncWalletCard } = useSyncWalletCard()

  const mutation = useMutation({
    mutationFn: ({ spinId }: Variables) => giveWheelPrize({ spinId }),
    onSuccess: (_data, { userId }) => {
      // Only the shop owner gives prizes, so the card is in the owner's shop
      syncWalletCard({ userId, storeId: store.data?.id })
      return Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.wheelSpins.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.givenRewards.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.store.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.customers.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.todayStats.all }),
      ])
    },
  })

  return { giveWheelPrize: mutation.mutate, ...mutation }
}
