import { colors, shadows } from "@/constants/colors"
import { Ionicons } from "@expo/vector-icons"
import { ComponentProps } from "react"
import { GestureResponderEvent, Pressable, View } from "react-native"

type Props = {
  icon: ComponentProps<typeof Ionicons>["name"]
  onPress: (event: GestureResponderEvent) => void
  // Says what the button does, it has no visible label
  accessibilityLabel: string
}

// The round yellow button in the middle of a tab bar. It rises above the bar, so the thumb finds it first.
export const RaisedTabButton = ({ icon, onPress, accessibilityLabel }: Props) => (
  <View className="flex-1 items-center">
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      className="-mt-[22px] active:opacity-80"
    >
      <View
        className="h-[68px] w-[68px] items-center justify-center rounded-full border-[4px] border-surface bg-sun"
        style={shadows.raisedButton}
      >
        <Ionicons name={icon} size={28} color={colors.ink} />
      </View>
    </Pressable>
  </View>
)
