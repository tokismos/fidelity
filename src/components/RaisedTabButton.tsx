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

// The round brown button in the middle of a tab bar. It is a little taller than the white pill,
// so it stands out above and below it.
export const RaisedTabButton = ({ icon, onPress, accessibilityLabel }: Props) => (
  <View className="flex-1 items-center justify-center">
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      className="h-[52px] items-center justify-center active:opacity-80"
    >
      <View
        className="h-[76px] w-[76px] items-center justify-center rounded-full border-[5px] border-ground bg-ink"
        style={shadows.raisedButton}
      >
        <Ionicons name={icon} size={30} color={colors.white} />
      </View>
    </Pressable>
  </View>
)
