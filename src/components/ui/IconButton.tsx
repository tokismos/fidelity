import { colors } from "@/constants/colors"
import { Ionicons } from "@expo/vector-icons"
import { ComponentProps } from "react"
import { Pressable } from "react-native"

type Props = {
  icon: ComponentProps<typeof Ionicons>["name"]
  onPress: () => void
  // Says what the button does, e.g. "History"
  accessibilityLabel: string
  // outline: a white circle with a thin line (nav bars). plain: only the icon (over a photo or the camera).
  // ink: a black circle, for the one action that matters on the screen.
  variant?: "outline" | "plain" | "ink"
  color?: string
  size?: number
}

const VARIANT_CLASS = {
  outline: "border-[1.5px] border-line-2 bg-surface",
  plain: "",
  ink: "bg-ink",
}

// A 44 x 44 round icon button
export const IconButton = ({ icon, onPress, accessibilityLabel, variant = "outline", color, size = 22 }: Props) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel={accessibilityLabel}
    className={`h-11 w-11 items-center justify-center rounded-full active:opacity-60 ${VARIANT_CLASS[variant]}`}
  >
    <Ionicons name={icon} size={size} color={color ?? (variant === "ink" ? colors.white : colors.ink)} />
  </Pressable>
)
