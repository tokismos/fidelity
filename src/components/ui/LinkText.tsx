import { AppText } from "@/components/ui/AppText"
import { Pressable } from "react-native"

type Props = {
  title: string
  onPress: () => void
  // leaf: a link in green ink. quiet: a soft, underlined second action in ink-2, like "Remove the last one"
  tone?: "leaf" | "quiet"
  disabled?: boolean
}

// Bold text that acts like a button, with a 44pt tall hit area
export const LinkText = ({ title, onPress, tone = "leaf", disabled = false }: Props) => (
  <Pressable
    onPress={onPress}
    disabled={disabled}
    accessibilityRole="button"
    accessibilityState={{ disabled }}
    hitSlop={{ left: 8, right: 8 }}
    className="min-h-[44px] items-center justify-center self-center px-2 active:opacity-60"
  >
    <AppText
      weight="bold"
      className={disabled ? "text-ink-3" : tone === "leaf" ? "text-leaf-ink" : "text-ink-2 underline"}
    >
      {title}
    </AppText>
  </Pressable>
)
