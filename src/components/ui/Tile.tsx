import { colors } from "@/constants/colors"
import { Ionicons } from "@expo/vector-icons"
import { ComponentProps } from "react"
import { Image, View } from "react-native"

type Tone = "neutral" | "leaf" | "sun" | "white" | "ink" | "grape" | "tomato"

type Props = {
  icon: ComponentProps<typeof Ionicons>["name"]
  tone?: Tone
  size?: "m" | "l"
  // A photo (the store image) shown instead of the icon when set
  imageUri?: string | null
}

const TONE_CLASS: Record<Tone, string> = {
  neutral: "bg-ground",
  leaf: "bg-leaf-bright",
  sun: "bg-sun",
  white: "border-[1.5px] border-line-2 bg-surface",
  ink: "bg-ink",
  grape: "bg-grape",
  tomato: "bg-tomato",
}

const ICON_COLOR: Record<Tone, string> = {
  neutral: colors.ink,
  leaf: colors.white,
  sun: colors.ink,
  white: colors.ink,
  ink: colors.white,
  grape: colors.white,
  tomato: colors.white,
}

// A solid circle with an icon. Size m is 44 (rows), size l is 52 (next to a large title).
export const Tile = ({ icon, tone = "neutral", size = "m", imageUri }: Props) => (
  <View
    className={`items-center justify-center overflow-hidden rounded-full ${TONE_CLASS[tone]} ${
      size === "l" ? "h-[52px] w-[52px]" : "h-11 w-11"
    }`}
  >
    {/* The photo covers the icon. While it loads, or if it fails, the icon shows. */}
    <Ionicons name={icon} size={size === "l" ? 24 : 21} color={ICON_COLOR[tone]} />
    {!!imageUri && (
      <Image source={{ uri: imageUri }} className="absolute inset-0 h-full w-full" accessibilityIgnoresInvertColors />
    )}
  </View>
)
