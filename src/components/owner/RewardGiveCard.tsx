import { Drawing } from "@/components/drawings/Drawing"
import { AppText } from "@/components/ui/AppText"
import { Card } from "@/components/ui/Card"
import { Chip } from "@/components/ui/Chip"
import { NumberTag } from "@/components/ui/NumberTag"
import { DrawingName } from "@/types"
import { View } from "react-native"

type Props = {
  picture: DrawingName
  title: string
  // Points it costs. Left out for a wheel prize, which shows a "Prize" chip instead.
  cost?: number
  // The small line under the title, e.g. "Tap to give" or "60 points to go"
  caption: string
  // Ready rewards are green and can be tapped
  ready: boolean
  onPress?: () => void
}

// One reward on the owner's customer screen: its picture, its cost on a yellow tag, its name
export const RewardGiveCard = ({ picture, title, cost, caption, ready, onPress }: Props) => (
  <Card
    onPress={onPress}
    accessibilityLabel={`${title}, ${caption}`}
    className={`min-h-[196px] items-center px-3 pb-4 pt-4 ${ready ? "border-[1.5px] border-leaf-bright bg-leaf-soft" : ""}`}
  >
    <Drawing name={picture} size={64} />
    <View className="mt-3">
      {cost === undefined ? (
        <Chip label="Prize" tone="sun" icon="trophy-outline" />
      ) : (
        <NumberTag value={cost} unit="pts" />
      )}
    </View>
    <AppText weight="bold" numberOfLines={2} className="mt-2 text-center text-[16px] leading-[20px]">
      {title}
    </AppText>
    <AppText
      weight={ready ? "bold" : "medium"}
      numberOfLines={1}
      className={`mt-[2px] text-center text-[13px] leading-[17px] ${ready ? "text-leaf-ink" : "text-ink-2"}`}
    >
      {caption}
    </AppText>
  </Card>
)
