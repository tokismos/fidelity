// Reads what the card shows from the database, with the service role client
import type { SupabaseClient } from "npm:@supabase/supabase-js@2.117.2"
import type { CardInput, CardReward } from "./card.ts"

type UserStoreRow = { id: string; points: number; store: { id: string; name: string; picture: string | null } }

type SpinRow = { reward: { title: string } | null }

type Props = {
  admin: SupabaseClient
  userId: string
  storeId: string
}

// The customer's card in the shop, or null when they have none there
export const loadCard = async ({ admin, userId, storeId }: Props) => {
  // Every card of the customer in the order of the app (getUserStores), for the shop color
  const { data: userStores, error: userStoresError } = await admin
    .from("user_stores")
    .select("id, points, store:stores!inner(id, name, picture)")
    .eq("user_id", userId)
    .order("created_at")
    .returns<UserStoreRow[]>()
  if (userStoresError) throw userStoresError

  const shopIndex = userStores.findIndex((row) => row.store.id === storeId)
  const userStore = userStores[shopIndex]
  if (!userStore) return null

  const [profile, rewards, progress, given, spins] = await Promise.all([
    admin.from("profiles").select("name, email").eq("id", userId).maybeSingle(),
    // Only active rewards, like getRewardsByStores
    admin
      .from("rewards")
      .select("id, title, type, config, is_one_time")
      .eq("store_id", storeId)
      .eq("status", "active")
      .order("created_at")
      .returns<CardReward[]>(),
    admin.from("reward_progress").select("reward_id, purchases").eq("user_id", userId).eq("store_id", storeId),
    admin.from("user_rewards").select("reward_id").eq("user_id", userId).eq("store_id", storeId),
    // Wheel prizes not given yet, like pendingPrizes in src/utils/wheel.ts
    admin
      .from("wheel_spins")
      .select("reward:rewards(title)")
      .eq("user_id", userId)
      .eq("store_id", storeId)
      .not("reward_id", "is", null)
      .is("given_at", null)
      .order("created_at", { ascending: false })
      .returns<SpinRow[]>(),
  ])
  const error = profile.error ?? rewards.error ?? progress.error ?? given.error ?? spins.error
  if (error) throw error

  const input: CardInput = {
    userId,
    storeId,
    storeName: userStore.store.name,
    picture: userStore.store.picture,
    shopIndex,
    points: userStore.points,
    profile: profile.data,
    rewards: rewards.data ?? [],
    progress: progress.data ?? [],
    givenRewardIds: (given.data ?? []).map((row) => row.reward_id),
    wheelPrizes: (spins.data ?? []).map((spin) => ({ title: spin.reward?.title ?? null })),
  }

  return { userStoreId: userStore.id, input }
}
