import { Id } from "@/types"
import { supabase } from "@/utils/supabase"

type Props = {
  userId: Id
  storeId: Id
}

// Rebuilds the customer's Google Wallet card for this shop. updated is false when they have no wallet card.
export const syncWalletCard = async ({ userId, storeId }: Props) => {
  if (!userId || !storeId) throw new Error("userId and storeId are required to sync a wallet card")

  const { data, error } = await supabase.functions.invoke<{ updated: boolean }>("google-wallet", {
    body: { action: "sync", userId, storeId },
  })
  if (error) throw error

  return data
}
