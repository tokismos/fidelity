import { Mascot } from "@/components/Mascot"
import { AppText } from "@/components/ui/AppText"
import { colors } from "@/constants/colors"
import { MascotName } from "@/types"
import { Ionicons } from "@expo/vector-icons"
import { ComponentProps } from "react"
import { View } from "react-native"
import Animated, { FadeInDown } from "react-native-reanimated"

type Size = "large" | "small"

type Props = {
  // A small icon in a grey circle, for a text with no mascot picture
  icon?: ComponentProps<typeof Ionicons>["name"]
  // The mascot picture, shown in place of the icon
  mascot?: MascotName
  // large: nothing else is on the screen. small: under a section title, or above the keyboard.
  size?: Size
  title: string
  message?: string
}

const MASCOT_SIZE: Record<Size, number> = { large: 160, small: 116 }

// The picture has its own empty edge, so it needs less room around it than the icon
const MASCOT_SPACE: Record<Size, string> = { large: "pb-10 pt-6", small: "pb-6 pt-2" }

export const EmptyState = ({ icon, mascot, size = "large", title, message }: Props) => (
  <View className={`items-center px-[30px] ${mascot ? MASCOT_SPACE[size] : "py-10"}`}>
    {mascot ? (
      <Mascot name={mascot} size={MASCOT_SIZE[size]} />
    ) : (
      icon && (
        <View className="h-14 w-14 items-center justify-center rounded-full bg-sunk">
          <Ionicons name={icon} size={28} color={colors.ink2} />
        </View>
      )
    )}
    {/* The words come up just after the picture */}
    <Animated.View entering={FadeInDown.delay(120).duration(280)} className="items-center">
      <AppText weight="bold" className={`mb-1 text-center text-[18px] ${mascot ? "mt-1" : icon ? "mt-3" : ""}`}>
        {title}
      </AppText>
      {message && <AppText className="text-center text-ink-2">{message}</AppText>}
    </Animated.View>
  </View>
)
