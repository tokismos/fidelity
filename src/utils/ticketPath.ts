// Which edges of a ticket are scalloped: the top and bottom (a coupon) or the two sides
export type TicketScallops = "topBottom" | "sides"

const RADIUS = 18
// Width of one half circle bite and the least flat space between two bites
const BITE = 12
const GAP = 8
// Keeps the outline inside the box, so its stroke is not cut
const INSET = 1

// One scalloped edge, `length` long, going in the direction (dx, dy). The bites go into the shape.
const scallopedEdge = (length: number, dx: number, dy: number) => {
  const count = Math.max(1, Math.floor(length / (BITE + GAP)))
  const flat = (length / count - BITE) / 2
  const line = `l${flat * dx} ${flat * dy}`
  const bite = `a${BITE / 2} ${BITE / 2} 0 0 0 ${BITE * dx} ${BITE * dy}`
  return Array.from({ length: count }, () => `${line}${bite}${line}`).join("")
}

const straightEdge = (length: number, dx: number, dy: number) => `l${length * dx} ${length * dy}`

// The outline of a ticket as an SVG path: round corners and half circle bites on two edges
export const ticketPath = (width: number, height: number, scallops: TicketScallops) => {
  const w = width - 2 * INSET - 2 * RADIUS
  const h = height - 2 * INSET - 2 * RADIUS
  if (w <= 0 || h <= 0) return ""

  const horizontal = scallops === "topBottom" ? scallopedEdge : straightEdge
  const vertical = scallops === "sides" ? scallopedEdge : straightEdge
  const corner = (dx: number, dy: number) => `a${RADIUS} ${RADIUS} 0 0 1 ${RADIUS * dx} ${RADIUS * dy}`

  return [
    `M${INSET + RADIUS} ${INSET}`,
    horizontal(w, 1, 0),
    corner(1, 1),
    vertical(h, 0, 1),
    corner(-1, 1),
    horizontal(w, -1, 0),
    corner(-1, -1),
    vertical(h, 0, -1),
    corner(1, -1),
    "Z",
  ].join("")
}
