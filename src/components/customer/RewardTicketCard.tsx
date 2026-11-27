import { Drawing } from "@/components/drawings/Drawing"
import { AppText } from "@/components/ui/AppText"
import { Button } from "@/components/ui/Button"
import { ProgressBar } from "@/components/ui/ProgressBar"
import { PurchaseDots } from "@/components/ui/PurchaseDots"
import { Ticket } from "@/components/ui/Ticket"
import { colors } from "@/constants/colors"
import { PastelTone } from "@/types"
import { RewardTicket } from "@/utils/rewardTickets"
import { Ionicons } from "@expo/vector-icons"
import { View } from "react-native"

type Props = {
  ticket: RewardTicket
  onOpen: () => void
  onShowCode: () => void
}

const TICKET_FILL: Record<PastelTone, string> = {
  peach: colors.peach,
  butter: colors.butter,
  blush: colors.blush,
  mint: colors.mint,
}

// One reward of the customer's Rewards tab: a pastel ticket in the shop's color
export const RewardTicketCard = ({ ticket, onOpen, onShowCode }: Props) => {
  const { progress } = ticket
  const label = `${ticket.title}, ${ticket.storeName}, ${ticket.isReady ? "ready" : ticket.line}`

  return (
    <Ticket
      scallops="sides"
      fill={TICKET_FILL[ticket.tone]}
      onPress={onOpen}
      accessibilityLabel={label}
      className="p-[18px]"
    >
      {ticket.fromWheel && (
        <View
          className={`mb-[10px] flex-row items-center gap-[6px] self-center rounded-full px-4 py-[6px] ${
            ticket.tone === "blush" ? "bg-surface" : "bg-blush"
          }`}
        >
          <Ionicons name="star" size={16} color={colors.sun} />
          <AppText weight="bold" className="text-[15px] text-ink">
            Won on the wheel
          </AppText>
        </View>
      )}

      <View className="flex-row items-center gap-[14px]">
        <Drawing name={ticket.drawing} size={84} />
        <View className="w-[1.5px] self-stretch bg-ink/20" />
        <View className="min-w-0 flex-1">
          <AppText weight="black" numberOfLines={2} className="text-[24px] leading-[28px] text-ink">
            {`${ticket.title},`}
          </AppText>
          <AppText weight="medium" numberOfLines={2} className="mt-[2px] text-[17px] text-ink">
            {ticket.storeName}
          </AppText>
        </View>
      </View>

      {ticket.isReady ? (
        <Button title="Show my code" onPress={onShowCode} className="mt-[14px]" />
      ) : (
        progress && (
          <View className="mt-[14px] gap-2">
            {progress.unit === "points" ? (
              <ProgressBar
                value={progress.target > 0 ? progress.current / progress.target : 0}
                accessibilityLabel={`${progress.current} of ${progress.target} points`}
              />
            ) : (
              <View className="items-center">
                <PurchaseDots total={progress.target} filled={progress.current} size="m" />
              </View>
            )}
            <AppText weight="bold" className="text-center text-[15px] text-ink">
              {ticket.line}
            </AppText>
          </View>
        )
      )}
    </Ticket>
  )
}
