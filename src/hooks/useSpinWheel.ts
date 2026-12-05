import { spinWheel } from "@/api/spinWheel"
import { queryKeys } from "@/hooks/queryKeys"
import { useAuth } from "@/hooks/useAuth"
import { useSyncWalletCard } from "@/hooks/useSyncWalletCard"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export const useSpinWheel = () => {
  const queryClient = useQueryClient()
  const { userId } = useAuth()
  const { syncWalletCard } = useSyncWalletCard()

  const mutation = useMutation({
    mutationFn: spinWheel,
    onSuccess: (_data, { storeId }) => {
      // The customer spins for themself
      syncWalletCard({ userId, storeId })
      return Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.wheelSpins.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.userStores.all }),
        queryClient.invalidateQueries({ queryKey: queryKeys.history.all }),
      ])
    },
  })

  return { spinWheel: mutation.mutate, ...mutation }
}
