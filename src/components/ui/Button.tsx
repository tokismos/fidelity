import { AppText } from "@/components/ui/AppText"
import { RibbonLoader } from "@/components/ui/RibbonLoader"
import { colors } from "@/constants/colors"
import { Ionicons } from "@expo/vector-icons"
import { ComponentProps } from "react"
import { usePressScale } from "@/hooks/usePressScale"
import { Pressable, View } from "react-native"
import Animated from "react-native-reanimated"

type Variant = "primary" | "leaf" | "white" | "line" | "danger"

type Props = {
  title: string
  onPress: () => void
  // primary (black): every normal action. leaf (green): act on something ready. white: on a colored area.
  // line: quiet second button. danger: delete, end, log out.
  variant?: Variant
  icon?: ComponentProps<typeof Ionicons>["name"]
  // Small second line under the title
  subtitle?: string
  isLoading?: boolean
  disabled?: boolean
  accessibilityLabel?: string
  // Layout classes only, e.g. "flex-1" for two buttons side by side
  className?: string
}

const VARIANT_CLASS: Record<Variant, string> = {
  primary: "bg-ink",
  leaf: "bg-leaf",
  white: "bg-surface",
  line: "border-[1.5px] border-line-2",
  danger: "border-[1.5px] border-danger-line",
}

const TEXT_CLASS: Record<Variant, string> = {
  primary: "text-white",
  leaf: "text-white",
  white: "text-ink",
  line: "text-ink",
  danger: "text-danger",
}

const CONTENT_COLOR: Record<Variant, string> = {
  primary: colors.white,
  leaf: colors.white,
  white: colors.ink,
  line: colors.ink,
  danger: colors.danger,
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

// The main button: a pill at least 58 high. It shrinks a little under the finger. Disabled uses the sunk color instead of fading.
export const Button = ({
  title,
  onPress,
  variant = "primary",
  icon,
  subtitle,
  isLoading = false,
  disabled = false,
  accessibilityLabel,
  className = "",
}: Props) => {
  const off = disabled && !isLoading
  const textClass = off ? "text-ink-3" : TEXT_CLASS[variant]
  const contentColor = off ? colors.ink3 : CONTENT_COLOR[variant]
  // On black the loader keeps the brand orange red, a brighter one so it stands out
  const loaderColor = variant === "primary" ? colors.tomatoBright : contentColor
  const press = usePressScale()

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={press.onPressIn}
      onPressOut={press.onPressOut}
      style={press.style}
      disabled={disabled || isLoading}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityState={{ disabled: disabled || isLoading, busy: isLoading }}
      className={`min-h-[58px] flex-row items-center justify-center gap-2 rounded-full px-6 py-2 active:opacity-80 ${
        off ? "bg-sunk" : VARIANT_CLASS[variant]
      } ${className}`}
    >
      {isLoading ? (
        // 30 wide is about 20 high, so it fits where the 22 icon sits
        <RibbonLoader size={30} color={loaderColor} />
      ) : (
        icon && <Ionicons name={icon} size={22} color={contentColor} />
      )}
      <View className="min-w-0 shrink items-center">
        {/* With big text a long title gets a little smaller instead of being cut */}
        <AppText
          weight="bold"
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.75}
          maxFontSizeMultiplier={1.4}
          className={`text-center text-[17px] ${textClass}`}
        >
          {title}
        </AppText>
        {subtitle && (
          <AppText
            numberOfLines={1}
            maxFontSizeMultiplier={1.3}
            className={`text-center text-[12px] opacity-80 ${textClass}`}
          >
            {subtitle}
          </AppText>
        )}
      </View>
    </AnimatedPressable>
  )
}
