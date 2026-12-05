import { ShopTone } from "@/types"

// One shop of the home ring
export type RingShop = {
  id: string
  points: number
  tone: ShopTone
}

// A part of the ring, angles in degrees clockwise from the top
export type RingArc = {
  id: string
  tone: ShopTone
  start: number
  end: number
}

// Where a shop picture sits on the ring
export type RingBadge = {
  id: string
  angle: number
}

// Most shop pictures on the ring, and the least angle between two of them so they never touch
const MAX_BADGES = 4
const BADGE_SPACE = 56
// Where the middle of the first shop's arc sits: up and to the right
const FIRST_ANGLE = 45

const turn = (angle: number) => ((angle % 360) + 360) % 360

// The ring split between the shops by their share of the points. A shop with few points still gets
// a part wide enough to see, and with no points anywhere every shop gets the same part.
export const ringArcs = (shops: RingShop[]): RingArc[] => {
  if (shops.length === 0) return []

  const total = shops.reduce((sum, shop) => sum + Math.max(0, shop.points), 0)
  const least = Math.min(0.12, 0.5 / shops.length)
  const shares = shops.map((shop) => Math.max(total > 0 ? Math.max(0, shop.points) / total : 1 / shops.length, least))
  const sum = shares.reduce((all, share) => all + share, 0)

  let cursor = FIRST_ANGLE - ((shares[0] / sum) * 360) / 2
  return shops.map((shop, index) => {
    const sweep = (shares[index] / sum) * 360
    const arc = { id: shop.id, tone: shop.tone, start: cursor, end: cursor + sweep }
    cursor += sweep
    return arc
  })
}

// The shops shown with their picture on the ring: the ones with the most points, each in the middle
// of its arc, then pushed apart where two would touch.
export const ringBadges = (shops: RingShop[], arcs: RingArc[]): RingBadge[] => {
  const top = shops
    .map((shop, index) => ({ shop, index }))
    .sort((a, b) => b.shop.points - a.shop.points || a.index - b.index)
    .slice(0, MAX_BADGES)

  const badges = top
    .flatMap(({ shop }) => {
      const arc = arcs.find((item) => item.id === shop.id)
      return arc ? [{ id: shop.id, angle: (arc.start + arc.end) / 2 }] : []
    })
    .sort((a, b) => a.angle - b.angle)

  if (badges.length < 2) return badges.map((badge) => ({ ...badge, angle: turn(badge.angle) }))

  for (let pass = 0; pass < 12; pass += 1) {
    badges.forEach((badge, index) => {
      const next = badges[(index + 1) % badges.length]
      const gap = turn(next.angle - badge.angle)
      if (gap >= BADGE_SPACE) return
      const push = (BADGE_SPACE - gap) / 2
      badge.angle -= push
      next.angle += push
    })
  }

  return badges.map((badge) => ({ ...badge, angle: turn(badge.angle) }))
}

// The point at `radius` from the center, angle in degrees clockwise from the top
export const ringPoint = (radius: number, angle: number) => {
  const radians = (angle * Math.PI) / 180
  return { x: radius * Math.sin(radians), y: -radius * Math.cos(radians) }
}
