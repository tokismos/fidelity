import { AppText } from "@/components/ui/AppText"
import { colors } from "@/constants/colors"
import { Ionicons } from "@expo/vector-icons"
import { ComponentProps } from "react"
import { View } from "react-native"

type Tone = "ink" | "sun" | "leaf" | "soft" | "outline"

type Props = {
  label: string
  // ink: default. sun: promotion only. leaf (green): "Ready". soft: a quiet state like "Paused". outline: neutral info
  tone?: Tone
  icon?: ComponentProps<typeof Ionicons>["name"]
}

const TONE_CLASS: Record<Tone, string> = {
  ink: "bg-ink",
  sun: "bg-sun",
  leaf: "bg-leaf-soft",
  soft: "bg-sunk",
  outline: "border-[1.5px] border-line-2",
}

const TEXT_CLASS: Record<Tone, string> = {
  ink: "text-white",
  sun: "text-ink",
  leaf: "text-ink",
  soft: "text-ink-2",
  outline: "text-ink",
}

const ICON_COLOR: Record<Tone, string> = {
  ink: colors.white,
  sun: colors.ink,
  leaf: colors.ink,
  soft: colors.ink2,
  outline: colors.ink,
}

export const Chip = ({ label, tone = "ink", icon }: Props) => (
  <View className={`h-[30px] shrink-0 flex-row items-center gap-[6px] rounded-full px-3 ${TONE_CLASS[tone]}`}>
    {icon && <Ionicons name={icon} size={14} color={ICON_COLOR[tone]} />}
    <AppText weight="bold" numberOfLines={1} maxFontSizeMultiplier={1.3} className={`text-[12px] ${TEXT_CLASS[tone]}`}>
      {label}
    </AppText>
  </View>
)
