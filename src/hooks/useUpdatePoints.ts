import { updatePoints } from "@/api/updatePoints"
import { queryKeys } from "@/hooks/queryKeys"
import { useSyncWalletCard } from "@/hooks/useSyncWalletCard"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export const useUpdatePoints = () => {
  const queryClient = useQueryClient()
  const { syncWalletCard } = useSyncWalletCard()

  const mutation = useMutation({
    mutationFn: updatePoints,
    onSuccess: (_data, { userId, storeId }) => {
      syncWalletCard({ userId, storeId })
      return Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.userStores.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.customers.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.history.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.store.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.todayStats.all }),
      ])
    },
  })

  return { updatePoints: mutation.mutate, ...mutation }
}
