import { colors } from "@/constants/colors"
import { Ionicons } from "@expo/vector-icons"
import { router } from "expo-router"
import { Pressable } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

type Props = {
  // Defaults to going back one screen
  onPress?: () => void
}

// A round back button that floats over the picture at the top of a screen that has no NavBar
export const FloatingBackButton = ({ onPress }: Props) => {
  const insets = useSafeAreaInsets()

  return (
    <Pressable
      onPress={onPress ?? (() => router.back())}
      accessibilityRole="button"
      accessibilityLabel="Back"
      className="absolute left-3 z-10 h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-line-2 bg-surface active:opacity-70"
      style={{ top: insets.top + 4 }}
    >
      <Ionicons name="chevron-back" size={22} color={colors.ink} />
    </Pressable>
  )
}
