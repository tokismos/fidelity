import { DrawingName, PastelTone, Reward, RewardProgress, StoreOverview, WheelSpin } from "@/types"
import { toGoLine } from "@/utils/customerRewards"
import { defaultRewardDrawing, pastelTone, rewardDrawing, toDrawingName } from "@/utils/drawings"

// One reward card of the customer's Rewards tab
export type RewardTicket = {
  id: string
  rewardId: string
  title: string
  storeId: string
  storeName: string
  // The card color of the shop, the same as on "My cards"
  tone: PastelTone
  drawing: DrawingName
  // Won on the prize wheel: ready, whatever the points
  fromWheel: boolean
  isReady: boolean
  // "18 points to go" or "2 more purchases" when not ready, what it asks for when ready
  line: string
  // Where the customer stands, null for a wheel prize or an offer with nothing to count
  progress: RewardProgress | null
}

const readyLine = (reward: Reward) => {
  switch (reward.type) {
    case "BUY_N_GET_1":
      return "Card full, 1 free"
    case "FREE_ITEM_WITH_PURCHASE":
      return `When you buy a ${reward.config.item_name}`
    default:
      return `${reward.config.points_needed_value} points`
  }
}

// Every reward of every shop as cards, split into ready and on the way, in the order of the shops.
// Wheel prizes waiting at a shop count as ready. Finished one time rewards are left out.
export const rewardTickets = (overviews: StoreOverview[], prizesByStore: Record<string, WheelSpin[]>) => {
  const ready: RewardTicket[] = []
  const onTheWay: RewardTicket[] = []

  overviews.forEach(({ userStore, items }, index) => {
    const store = { storeId: userStore.store.id, storeName: userStore.store.name, tone: pastelTone(index) }
    const open = items.filter((item) => !item.progress.isFinished)

    const ticket = ({ reward, progress }: (typeof open)[number]): RewardTicket => ({
      ...store,
      id: reward.id,
      rewardId: reward.id,
      title: reward.title,
      drawing: rewardDrawing(reward),
      fromWheel: false,
      isReady: progress.isReady,
      line: progress.isReady ? readyLine(reward) : toGoLine(progress),
      progress: progress.unit === null ? null : progress,
    })

    const prizes: RewardTicket[] = (prizesByStore[userStore.store.id] ?? []).flatMap((prize) =>
      prize.reward_id
        ? [
            {
              ...store,
              id: prize.id,
              rewardId: prize.reward_id,
              title: prize.reward?.title ?? "Prize",
              drawing:
                toDrawingName(prize.reward?.picture) ??
                (prize.reward ? defaultRewardDrawing(prize.reward.type) : "gift"),
              fromWheel: true,
              isReady: true,
              line: "Won on the wheel",
              progress: null,
            },
          ]
        : [],
    )

    // Counted rewards first, then wheel prizes, then offers that need no points
    const counted = open.filter((item) => item.progress.isReady && item.progress.unit !== null)
    const offers = open.filter((item) => item.progress.isReady && item.progress.unit === null)
    ready.push(...counted.map(ticket), ...prizes, ...offers.map(ticket))
    onTheWay.push(...open.filter((item) => !item.progress.isReady).map(ticket))
  })

  return { ready, onTheWay }
}
