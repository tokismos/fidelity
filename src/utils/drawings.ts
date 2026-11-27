import { DRAWINGS, PASTEL_TONES } from "@/constants/drawings"
import { DrawingName, PastelTone, Reward } from "@/types"

// A saved picture name, or null when it is empty or not a drawing this version of the app has
export const toDrawingName = (picture: string | null | undefined): DrawingName | null =>
  DRAWINGS.find((drawing) => drawing.name === picture)?.name ?? null

// The drawing of a shop: the one its owner picked, else a small shop front
export const shopDrawing = (picture: string | null | undefined): DrawingName => toDrawingName(picture) ?? "shop"

// The drawing of a reward when its owner picked none: a tag for discounts, a gift for the rest
export const defaultRewardDrawing = (type: Reward["type"]): DrawingName =>
  type === "DISCOUNT_PERCENTAGE" || type === "DISCOUNT_FIX" ? "tag" : "gift"

export const rewardDrawing = (reward: Pick<Reward, "picture" | "type">): DrawingName =>
  toDrawingName(reward.picture) ?? defaultRewardDrawing(reward.type)

// The card color of a shop, from its place in the customer's list of shops
export const pastelTone = (index: number): PastelTone => PASTEL_TONES[Math.max(0, index) % PASTEL_TONES.length]
