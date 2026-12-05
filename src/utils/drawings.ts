import { colors } from "@/constants/colors"
import { DRAWING_GROUPS, DRAWINGS, SHOP_TONES } from "@/constants/drawings"
import { DrawingGroupName, DrawingName, Reward, ShopTone } from "@/types"

// A saved picture name, or null when it is empty or not a picture this version of the app has
export const toDrawingName = (picture: string | null | undefined): DrawingName | null =>
  DRAWINGS.find((drawing) => drawing.name === picture)?.name ?? null

// The picture of a shop: the one its owner picked, else a small shop front
export const shopDrawing = (picture: string | null | undefined): DrawingName => toDrawingName(picture) ?? "shop"

const TYPE_DRAWING: Record<Reward["type"], DrawingName> = {
  FREE_ITEM: "gift",
  DISCOUNT_PERCENTAGE: "tag",
  DISCOUNT_FIX: "coupon",
  BUY_N_GET_1: "stampcard",
  FREE_ITEM_WITH_PURCHASE: "bagwithgift",
}

// The picture of a reward when its owner picked none: the one of its type
export const defaultRewardDrawing = (type: Reward["type"]): DrawingName => TYPE_DRAWING[type]

export const rewardDrawing = (reward: Pick<Reward, "picture" | "type">): DrawingName =>
  toDrawingName(reward.picture) ?? defaultRewardDrawing(reward.type)

// The picker group a picture is in
export const drawingGroup = (name: DrawingName | null): DrawingGroupName | null =>
  DRAWING_GROUPS.find((group) => group.drawings.some((drawing) => drawing.name === name))?.name ?? null

// The color of a shop, from its place in the customer's list of shops
export const shopTone = (index: number): ShopTone => SHOP_TONES[Math.max(0, index) % SHOP_TONES.length]

const TONE_COLOR: Record<ShopTone, string> = {
  leaf: colors.leafBright,
  grape: colors.grape,
  tomato: colors.tomato,
  sun: colors.sun,
}

// The raw color of a shop tone, for SVG
export const shopToneColor = (tone: ShopTone): string => TONE_COLOR[tone]
