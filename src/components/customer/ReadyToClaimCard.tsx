import { AppText } from "@/components/ui/AppText"
import { Card } from "@/components/ui/Card"
import { PictureBadge } from "@/components/ui/PictureBadge"
import { colors } from "@/constants/colors"
import { RewardTicket } from "@/utils/rewardTickets"
import { Ionicons } from "@expo/vector-icons"
import { View } from "react-native"

type Props = {
  ticket: RewardTicket
  // How many other rewards are ready too
  moreCount: number
  onPress: () => void
}

// The first reward ready to claim, under the QR code of "My code". Green, because it is ready.
export const ReadyToClaimCard = ({ ticket, moreCount, onPress }: Props) => (
  <Card
    onPress={onPress}
    accessibilityLabel={`Ready to claim: ${ticket.title} at ${ticket.storeName}${
      moreCount > 0 ? `, and ${moreCount} more` : ""
    }`}
    className="mx-4 flex-row items-center gap-3 border-[1.5px] border-leaf-bright bg-leaf-soft p-[14px]"
  >
    <PictureBadge name={ticket.drawing} size={56} />
    <View className="min-w-0 flex-1">
      <AppText weight="bold" numberOfLines={2} className="text-[17px] leading-[22px]">
        {ticket.title}
      </AppText>
      <AppText weight="bold" numberOfLines={2} className="text-[14px] leading-[19px] text-leaf-ink">
        Ready at {ticket.storeName}
        {moreCount > 0 ? `, and ${moreCount} more` : ""}
      </AppText>
    </View>
    <Ionicons name="chevron-forward" size={20} color={colors.leafInk} />
  </Card>
)
