import { Drawing } from "@/components/drawings/Drawing"
import { AppText } from "@/components/ui/AppText"
import { Button } from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { Chip } from "@/components/ui/Chip"
import { NumberTag } from "@/components/ui/NumberTag"
import { ProgressBar } from "@/components/ui/ProgressBar"
import { PurchaseDots } from "@/components/ui/PurchaseDots"
import { SHOP_TONE_FILL } from "@/constants/drawings"
import { RewardTicket } from "@/utils/rewardTickets"
import { View } from "react-native"

type Props = {
  ticket: RewardTicket
  onOpen: () => void
  onShowCode: () => void
}

// One reward of the customer's Rewards tab: its picture, its shop with the shop color, its cost on a tag.
// Green with a "Show my code" button when it is ready, else how far the customer is.
export const RewardCard = ({ ticket, onOpen, onShowCode }: Props) => {
  const { progress } = ticket
  const label = `${ticket.title}, ${ticket.storeName}, ${ticket.isReady ? "ready" : ticket.line}`
  const tag =
    progress?.unit === "points"
      ? progress.target
      : progress?.unit === "purchases"
        ? `${progress.current}/${progress.target}`
        : null

  return (
    <Card
      onPress={onOpen}
      accessibilityLabel={label}
      className={`p-[14px] ${ticket.isReady ? "border-[1.5px] border-leaf-bright bg-leaf-soft" : ""}`}
    >
      <View className="flex-row items-center gap-3">
        <View
          className={`h-[60px] w-[60px] items-center justify-center rounded-[20px] ${ticket.isReady ? "bg-surface" : "bg-ground"}`}
        >
          <Drawing name={ticket.drawing} size={44} />
        </View>
        <View className="min-w-0 flex-1">
          <AppText weight="bold" numberOfLines={2} className="text-[17px] leading-[22px]">
            {ticket.title}
          </AppText>
          <View className="mt-[2px] flex-row items-center gap-[6px]">
            <View className={`h-[10px] w-[10px] rounded-full ${SHOP_TONE_FILL[ticket.tone]}`} />
            <AppText
              numberOfLines={1}
              className={`min-w-0 flex-1 text-[14px] leading-[19px] ${ticket.isReady ? "text-leaf-ink" : "text-ink-2"}`}
            >
              {ticket.storeName}
            </AppText>
          </View>
        </View>
        {tag !== null && (
          <NumberTag
            value={tag}
            unit={progress?.unit === "points" ? "pts" : undefined}
            tone={ticket.isReady ? "sun" : "soft"}
          />
        )}
      </View>

      {ticket.fromWheel && (
        <View className="mt-[10px] flex-row">
          <Chip label="Won on the wheel" tone="sun" icon="star" />
        </View>
      )}

      {ticket.isReady ? (
        <Button title="Show my code" icon="qr-code-outline" onPress={onShowCode} className="mt-3" />
      ) : (
        progress && (
          <View className="mt-3 gap-2">
            {progress.unit === "points" ? (
              <ProgressBar
                value={progress.target > 0 ? progress.current / progress.target : 0}
                accessibilityLabel={`${progress.current} of ${progress.target} points`}
              />
            ) : (
              <PurchaseDots total={progress.target} filled={progress.current} size="m" />
            )}
            <AppText weight="bold" className="text-[14px] leading-[19px]">
              {ticket.line}
            </AppText>
          </View>
        )
      )}
    </Card>
  )
}
