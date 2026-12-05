// What the Google Wallet card of one customer in one shop shows. Plain data in, plain data out:
// no network and no Deno here, so it can be tested anywhere.

export type RewardType =
  "FREE_ITEM" | "DISCOUNT_PERCENTAGE" | "DISCOUNT_FIX" | "BUY_N_GET_1" | "FREE_ITEM_WITH_PURCHASE"

export type CardReward = {
  id: string
  title: string
  type: RewardType
  // The reward's config column: { points_needed_value } or { required_purchases }, among others
  config: Record<string, unknown>
  is_one_time: boolean
}

export type CardInput = {
  userId: string
  storeId: string
  storeName: string
  picture: string | null
  // Where this shop is in the customer's list of shops (0 based), it picks the color
  shopIndex: number
  points: number
  profile: { name: string | null; email: string | null } | null
  // Active rewards of the shop, oldest first
  rewards: CardReward[]
  // Purchase counts on Buy N get 1 cards
  progress: { reward_id: string; purchases: number }[]
  // Rewards the customer already received in this shop
  givenRewardIds: string[]
  // Wheel prizes won and not given yet, newest first
  wheelPrizes: { title: string | null }[]
}

export type ShopTone = "leaf" | "grape" | "tomato" | "sun"

export type CardField = {
  id: "points" | "reward" | "card" | "to_go"
  header: string
  body: string
}

export type CardContent = {
  issuerName: string
  programName: string
  // Name of the PNG of the shop picture, without ".png"
  logo: string
  tone: ShopTone
  backgroundColor: string
  points: number
  fields: CardField[]
  barcodeValue: string
  holderName: string
}

type Progress = {
  current: number
  target: number
  unit: "points" | "purchases" | null
  isReady: boolean
  isFinished: boolean
}

type RewardWithProgress = { reward: CardReward; progress: Progress }

// Mirrors SHOP_TONES in src/constants/drawings.ts and shopTone in src/utils/drawings.ts
const SHOP_TONES: ShopTone[] = ["leaf", "grape", "tomato", "sun"]

// The soft color of each tone
const TONE_BACKGROUND: Record<ShopTone, string> = {
  leaf: "#DDF2D2",
  grape: "#F4DAF7",
  tomato: "#FBDDD2",
  sun: "#FDEFB4",
}

export const shopTone = (index: number): ShopTone => SHOP_TONES[Math.max(0, index) % SHOP_TONES.length]

// The shop picture, else the small shop front. Like shopDrawing in src/utils/drawings.ts, but it only checks
// that the name is a simple file name, the list of pictures lives in the app.
export const logoName = (picture: string | null) => (picture && /^[a-z0-9]+$/.test(picture) ? picture : "shop")

// Mirrors customerName in src/utils/text.ts
export const customerName = (profile: CardInput["profile"]) => {
  const name = profile?.name?.trim()
  if (name) return name

  const emailName = (profile?.email ?? "").split("@")[0].trim()
  return emailName || "Customer"
}

const configNumber = (config: Record<string, unknown>, key: string) => {
  const value = Number(config[key])
  return Number.isFinite(value) ? value : 0
}

// Mirrors getRewardProgress in src/utils/rewards.ts
const rewardProgress = (reward: CardReward, points: number, purchases: number, alreadyReceived: boolean): Progress => {
  const isFinished = reward.is_one_time && alreadyReceived

  switch (reward.type) {
    case "BUY_N_GET_1": {
      const target = configNumber(reward.config, "required_purchases")
      return {
        current: Math.min(purchases, target),
        target,
        unit: "purchases",
        isReady: !isFinished && purchases >= target,
        isFinished,
      }
    }
    case "DISCOUNT_PERCENTAGE":
    case "DISCOUNT_FIX":
    case "FREE_ITEM": {
      const target = configNumber(reward.config, "points_needed_value")
      return {
        current: Math.min(points, target),
        target,
        unit: "points",
        isReady: !isFinished && points >= target,
        isFinished,
      }
    }
    case "FREE_ITEM_WITH_PURCHASE":
      return { current: 0, target: 0, unit: null, isReady: !isFinished, isFinished }
  }
}

// Mirrors the items of useStoreOverviews in src/hooks/useStoreOverviews.ts
const withProgress = (input: CardInput): RewardWithProgress[] =>
  input.rewards.map((reward) => {
    const purchases = input.progress.find((row) => row.reward_id === reward.id)?.purchases ?? 0
    const alreadyReceived = input.givenRewardIds.includes(reward.id)
    return { reward, progress: rewardProgress(reward, input.points, purchases, alreadyReceived) }
  })

// The first ready reward, in the order of rewardTickets in src/utils/rewardTickets.ts: counted rewards, then
// wheel prizes. Offers that need no points are left out, they are always ready.
const firstReadyTitle = (items: RewardWithProgress[], wheelPrizes: CardInput["wheelPrizes"]) => {
  const counted = items.find(
    (item) => !item.progress.isFinished && item.progress.isReady && item.progress.unit !== null,
  )
  if (counted) return counted.reward.title

  const prize = wheelPrizes[0]
  return prize ? (prize.title ?? "Prize") : null
}

// The closest points reward not reached yet. Mirrors pointsRewards and the "next" of shopSummary in
// src/utils/customerRewards.ts
const nextPointsReward = (items: RewardWithProgress[]) =>
  items
    .filter((item) => item.progress.unit === "points" && !item.progress.isFinished)
    .sort((a, b) => a.progress.target - b.progress.target)
    .find((item) => !item.progress.isReady)

// The purchase card to show: a full one, else the one closest to full. Mirrors mainCard in
// src/utils/customerRewards.ts
const mainCard = (items: RewardWithProgress[]) => {
  const cards = items.filter((item) => item.progress.unit === "purchases" && !item.progress.isFinished)
  const ratio = ({ progress }: RewardWithProgress) => (progress.target > 0 ? progress.current / progress.target : 1)
  return cards.find((item) => item.progress.isReady) ?? [...cards].sort((a, b) => ratio(b) - ratio(a))[0]
}

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`

export const buildCard = (input: CardInput): CardContent => {
  const items = withProgress(input)
  const tone = shopTone(input.shopIndex)
  const fields: CardField[] = [{ id: "points", header: "Points", body: String(input.points) }]

  const ready = firstReadyTitle(items, input.wheelPrizes)
  const next = ready ? undefined : nextPointsReward(items)
  if (ready) {
    fields.push({ id: "reward", header: "Ready now", body: ready })
  } else if (next) {
    fields.push({ id: "reward", header: "Next reward", body: next.reward.title })
  }

  const card = mainCard(items)
  if (card) {
    fields.push({ id: "card", header: card.reward.title, body: `${card.progress.current} of ${card.progress.target}` })
  }

  if (next) {
    fields.push({
      id: "to_go",
      header: "To go",
      body: plural(Math.max(0, next.progress.target - input.points), "point"),
    })
  }

  return {
    issuerName: input.storeName,
    programName: "Loyalty card",
    logo: logoName(input.picture),
    tone,
    backgroundColor: TONE_BACKGROUND[tone],
    points: input.points,
    fields,
    barcodeValue: input.userId,
    holderName: customerName(input.profile),
  }
}
