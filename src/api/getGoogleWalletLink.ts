import { Id } from "@/types"
import { supabase } from "@/utils/supabase"

type Props = {
  storeId: Id
}

// A Google "save to wallet" link for the signed in customer's card in this shop
export const getGoogleWalletLink = async ({ storeId }: Props) => {
  if (!storeId) throw new Error("storeId is required to get a Google Wallet link")

  const { data, error } = await supabase.functions.invoke<{ url: string }>("google-wallet", {
    body: { action: "link", storeId },
  })
  if (error) throw error

  return data
}
