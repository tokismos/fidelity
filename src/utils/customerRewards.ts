import { Reward, RewardProgress, RewardWithProgress } from "@/types"
import { describeReward } from "@/utils/rewards"

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`

// What a reward asks for: "Costs 300 points", "Buy 9, get 1 free" or "Free with a burger"
export const rewardCostLine = (reward: Reward) => {
  switch (reward.type) {
    case "BUY_N_GET_1":
      return describeReward(reward)
    case "FREE_ITEM_WITH_PURCHASE":
      return `Free with a ${reward.config.item_name}`
    default:
      return `Costs ${plural(reward.config.points_needed_value, "point")}`
  }
}

// What is left before a reward is ready: "160 points to go" or "2 more purchases"
export const toGoLine = ({ current, target, unit }: RewardProgress) => {
  const remaining = Math.max(0, target - current)
  if (unit === "purchases") return `${remaining} more ${remaining === 1 ? "purchase" : "purchases"}`
  return `${plural(remaining, "point")} to go`
}

const pointsRewards = (items: RewardWithProgress[]) =>
  items
    .filter((item) => item.progress.unit === "points" && !item.progress.isFinished)
    .sort((a, b) => a.progress.target - b.progress.target)

// The purchase card to show first: a full one, else the one closest to full
const mainCard = (items: RewardWithProgress[]) => {
  const cards = items.filter((item) => item.progress.unit === "purchases" && !item.progress.isFinished)
  const ratio = ({ progress }: RewardWithProgress) => (progress.target > 0 ? progress.current / progress.target : 1)
  return cards.find((item) => item.progress.isReady) ?? [...cards].sort((a, b) => ratio(b) - ratio(a))[0]
}

// What a shop card on "My cards" shows under the shop name
export type ShopSummary =
  | {
      kind: "points"
      // The closest reward not reached yet, and the best one already reached
      next: RewardWithProgress | undefined
      reached: RewardWithProgress | undefined
    }
  | { kind: "card"; card: RewardWithProgress }
  | { kind: "none"; offer: RewardWithProgress | undefined }

export const shopSummary = (items: RewardWithProgress[]): ShopSummary => {
  const rewards = pointsRewards(items)

  if (rewards.length > 0) {
    return {
      kind: "points",
      next: rewards.find((item) => !item.progress.isReady),
      reached: [...rewards].reverse().find((item) => item.progress.isReady),
    }
  }

  const card = mainCard(items)
  if (card) return { kind: "card", card }

  return {
    kind: "none",
    offer: items.find((item) => item.progress.unit === null && !item.progress.isFinished),
  }
}
