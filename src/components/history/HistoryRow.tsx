import { Chip } from "@/components/ui/Chip"
import { ListRow } from "@/components/ui/ListRow"
import { NumberTag } from "@/components/ui/NumberTag"
import { Tile } from "@/components/ui/Tile"
import { OperationType, TimelineEntry } from "@/types"
import { formatClock } from "@/utils/time"
import { Ionicons } from "@expo/vector-icons"
import { ComponentProps } from "react"

type Props = {
  entry: TimelineEntry
  // Ids of wheel prizes the owner has not given yet
  waitingIds: Set<string>
}

type IconName = ComponentProps<typeof Ionicons>["name"]

type Line = {
  icon: IconName
  waiting: boolean
  title: string
  amount: string
}

const POINTS_LINES: Record<OperationType, { icon: IconName; title: string; sign: "+" | "-" }> = {
  add: { icon: "add-outline", title: "Points added", sign: "+" },
  subtract: { icon: "remove-outline", title: "Points removed", sign: "-" },
  reward_redemption: { icon: "gift-outline", title: "Points used", sign: "-" },
  wheel_bonus: { icon: "disc-outline", title: "Points won on the wheel", sign: "+" },
}

const MULTIPLIER_WORDS: Record<number, string> = { 2: "doubled", 3: "tripled" }

const describe = (entry: TimelineEntry, waitingIds: Set<string>): Line => {
  switch (entry.kind) {
    case "points": {
      const { icon, title, sign } = POINTS_LINES[entry.operation]
      return { icon, waiting: false, title, amount: `${sign}${entry.amount}` }
    }
    case "purchase": {
      const added = entry.change > 0
      return {
        icon: "ticket-outline",
        waiting: false,
        title: `${added ? "Purchase added" : "Purchase removed"}, ${entry.title}`,
        amount: added ? "+1" : "-1",
      }
    }
    case "reward":
      if (entry.fromWheel) {
        return { icon: "disc-outline", waiting: waitingIds.has(entry.id), title: `Won ${entry.title}`, amount: "" }
      }
      return {
        icon: "gift-outline",
        waiting: false,
        title: `Reward given, ${entry.title}`,
        amount: entry.pointsCost !== null ? `-${entry.pointsCost}` : "",
      }
  }
}

// "10:42 AM", plus "doubled" when a promotion multiplied the points
const timeLine = (entry: TimelineEntry) => {
  const time = formatClock(entry.date)
  if (entry.kind !== "points" || entry.multiplier <= 1) return time
  return `${time}, ${MULTIPLIER_WORDS[entry.multiplier] ?? `x${entry.multiplier}`}`
}

// One line of a customer's history. What came in sits on a yellow tag, what went out on a grey one.
export const HistoryRow = ({ entry, waitingIds }: Props) => {
  const line = describe(entry, waitingIds)

  return (
    <ListRow
      title={line.title}
      titleLines={2}
      subtitle={timeLine(entry)}
      leading={<Tile icon={line.icon} tone={line.waiting ? "leaf" : "neutral"} />}
      trailing={
        line.waiting ? (
          <Chip label="Waiting" tone="leaf" />
        ) : line.amount ? (
          <NumberTag value={line.amount} tone={line.amount.startsWith("+") ? "sun" : "soft"} />
        ) : undefined
      }
    />
  )
}
