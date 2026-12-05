import { Drawing } from "@/components/drawings/Drawing"
import { AppText } from "@/components/ui/AppText"
import { DrawingName } from "@/types"
import { ReactNode } from "react"
import { Pressable, View } from "react-native"

type Props = {
  drawing: DrawingName
  title: string
  // Small line under the title. `ready` writes it in green.
  caption?: string
  isReady?: boolean
  // Under the text: a progress bar or purchase dots
  detail?: ReactNode
  // Right of the text: a NumberTag or a Chip
  trailing?: ReactNode
  onPress: () => void
  accessibilityLabel?: string
}

// One reward in a list: its picture on a grey tile, its name, where the customer stands, and its cost on the right
export const RewardRow = ({
  drawing,
  title,
  caption,
  isReady = false,
  detail,
  trailing,
  onPress,
  accessibilityLabel,
}: Props) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel={accessibilityLabel ?? (caption ? `${title}, ${caption}` : title)}
    className="min-h-[72px] flex-row items-center gap-3 px-[14px] py-3 active:bg-ground"
  >
    <View className="h-12 w-12 items-center justify-center rounded-2xl bg-ground">
      <Drawing name={drawing} size={34} />
    </View>
    <View className="min-w-0 flex-1">
      <AppText weight="bold" numberOfLines={2} className="text-[16px] leading-[20px]">
        {title}
      </AppText>
      {!!caption && (
        <AppText
          weight={isReady ? "bold" : "medium"}
          numberOfLines={2}
          className={`text-[13px] leading-[18px] ${isReady ? "text-leaf-ink" : "text-ink-2"}`}
        >
          {caption}
        </AppText>
      )}
      {detail && <View className="mt-2">{detail}</View>}
    </View>
    {trailing}
  </Pressable>
)
