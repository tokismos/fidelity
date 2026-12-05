import { Id, RewardConfig } from "@/types"
import { supabase } from "@/utils/supabase"

type Props = {
  rewardId: Id
  title: string
  description: string
  config: RewardConfig
  isOneTime: boolean
  // The name of the reward's drawing, null for the default one
  picture: string | null
}

export const updateReward = async ({ rewardId, title, description, config, isOneTime, picture }: Props) => {
  if (!rewardId) throw new Error("rewardId is required to update a reward")

  const { error } = await supabase
    .from("rewards")
    .update({ title, description, config, is_one_time: isOneTime, picture })
    .eq("id", rewardId)
  if (error) throw error
}
