import { AppText } from "@/components/ui/AppText"
import { colors } from "@/constants/colors"
import { Ionicons } from "@expo/vector-icons"
import { ComponentProps } from "react"
import { Pressable, View } from "react-native"

type Props = {
  icon: ComponentProps<typeof Ionicons>["name"]
  label: string
  onPress: () => void
  // Read by screen readers when the short label is not enough, e.g. "Remove points"
  accessibilityLabel?: string
}

// A second action of a screen: a black circle with a white icon and a small label under it
export const CircleAction = ({ icon, label, onPress, accessibilityLabel }: Props) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel={accessibilityLabel ?? label}
    className="min-w-[76px] items-center gap-[6px] active:opacity-70"
  >
    <View className="h-14 w-14 items-center justify-center rounded-full bg-ink">
      <Ionicons name={icon} size={24} color={colors.white} />
    </View>
    <AppText weight="bold" numberOfLines={1} className="text-[13px] leading-[16px]">
      {label}
    </AppText>
  </Pressable>
)
