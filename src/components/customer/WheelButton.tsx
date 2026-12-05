import { Drawing } from "@/components/drawings/Drawing"
import { AppText } from "@/components/ui/AppText"
import { Pressable, View } from "react-native"

type Props = {
  // True when the customer can spin now: the button turns black
  canSpin: boolean
  // Small second line: the wait before the next spin, or the prizes waiting
  line: string | null
  onPress: () => void
}

// The way to the prize wheel on the shop screen. Black when a spin is ready, a quiet outline while waiting.
export const WheelButton = ({ canSpin, line, onPress }: Props) => {
  const title = canSpin ? "Spin the wheel" : "Prize wheel"
  const textClass = canSpin ? "text-white" : "text-ink"

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={line ? `${title}, ${line}` : title}
      className={`mx-4 h-[58px] flex-row items-center justify-center gap-3 rounded-full px-6 active:opacity-80 ${
        canSpin ? "bg-ink" : "border-[1.5px] border-line-2"
      }`}
    >
      <Drawing name="wheel" size={32} />
      <View className="min-w-0 shrink">
        <AppText weight="bold" numberOfLines={1} className={`text-[17px] leading-[21px] ${textClass}`}>
          {title}
        </AppText>
        {!!line && (
          <AppText numberOfLines={1} className={`text-[12px] leading-[15px] ${canSpin ? "text-white" : "text-ink-2"}`}>
            {line}
          </AppText>
        )}
      </View>
    </Pressable>
  )
}
