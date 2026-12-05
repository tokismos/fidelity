import { Avatar } from "@/components/ui/Avatar"
import { ListRow } from "@/components/ui/ListRow"
import { NumberTag } from "@/components/ui/NumberTag"
import { CustomerProfile } from "@/types"
import { customerName, initials } from "@/utils/text"
import { router } from "expo-router"

type Props = {
  userId: string
  points: number
  profile: CustomerProfile | null
  // Writes "Reward ready" in green under the name: the customer has enough points for a reward
  canAfford?: boolean
}

// A customer in an owner list: initials, name, points on a yellow tag. Opens the customer screen.
export const CustomerRow = ({ userId, points, profile, canAfford = false }: Props) => {
  const name = customerName(profile)

  return (
    <ListRow
      title={name}
      subtitle={canAfford ? "Reward ready" : undefined}
      subtitleTone="leaf"
      leading={<Avatar label={initials(name)} />}
      trailing={<NumberTag value={points} />}
      showChevron
      accessibilityLabel={`${name}, ${points} points${canAfford ? ", a reward is ready" : ""}`}
      onPress={() => router.push({ pathname: "/admin/customer/[userId]", params: { userId } })}
    />
  )
}
