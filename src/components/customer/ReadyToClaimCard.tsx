import { Drawing } from "@/components/drawings/Drawing"
import { AppText } from "@/components/ui/AppText"
import { Card } from "@/components/ui/Card"
import { RewardTicket } from "@/utils/rewardTickets"
import { View } from "react-native"

type Props = {
  ticket: RewardTicket
  // How many other rewards are ready too
  moreCount: number
  onPress: () => void
}

// The first reward ready to claim, under the QR code of "My code"
export const ReadyToClaimCard = ({ ticket, moreCount, onPress }: Props) => (
  <Card
    onPress={onPress}
    accessibilityLabel={`Ready to claim: ${ticket.title} at ${ticket.storeName}${
      moreCount > 0 ? `, and ${moreCount} more` : ""
    }`}
    className="mx-4 mt-4 flex-row items-center gap-4 bg-mint p-4"
  >
    <Drawing name={ticket.drawing} size={72} />
    <View className="w-[1.5px] self-stretch bg-ink/20" />
    <View className="flex-1">
      <AppText weight="bold" className="text-[16px] text-ink">
        Ready to claim:
      </AppText>
      <AppText weight="black" numberOfLines={2} className="text-[20px] leading-[24px] text-ink">
        {ticket.title},
      </AppText>
      <AppText weight="black" numberOfLines={1} className="text-[20px] leading-[24px] text-ink">
        {ticket.storeName}
      </AppText>
      {moreCount > 0 && (
        <AppText weight="medium" className="mt-1 text-[14px] text-ink-2">
          and {moreCount} more
        </AppText>
      )}
    </View>
  </Card>
)
