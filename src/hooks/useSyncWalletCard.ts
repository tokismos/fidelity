import { syncWalletCard } from "@/api/syncWalletCard"
import { useMutation } from "@tanstack/react-query"

// Keeps a customer's Google Wallet card up to date after a change to their card in a shop.
// Fire and forget: mutate never throws, and nothing in the app needs a refresh after it.
export const useSyncWalletCard = () => {
  const mutation = useMutation({
    mutationFn: syncWalletCard,
    // The wallet card is a background extra: a failed sync (no wallet set up, offline) must never reach the owner
    onError: () => undefined,
  })

  return { syncWalletCard: mutation.mutate, ...mutation }
}
