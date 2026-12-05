import { usePressScale } from "@/hooks/usePressScale"
import { ReactNode } from "react"
import { Pressable, View } from "react-native"
import Animated from "react-native-reanimated"

type Props = {
  children: ReactNode
  onPress?: () => void
  accessibilityLabel?: string
  // Extra classes for spacing or padding. A `bg-` class replaces the white surface and its line.
  className?: string
}

const HAS_BACKGROUND = /(^|\s)bg-/

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

// White surface with 28 corners, a thin line and no shadow. A `bg-` class replaces the white and the line.
// A card that can be pressed shrinks a little under the finger.
export const Card = ({ children, onPress, accessibilityLabel, className = "" }: Props) => {
  const classes = `overflow-hidden rounded-[28px] ${
    HAS_BACKGROUND.test(className) ? "" : "border-[1.5px] border-line bg-surface"
  } ${className}`

  const press = usePressScale(0.98)

  if (!onPress) return <View className={classes}>{children}</View>

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={press.onPressIn}
      onPressOut={press.onPressOut}
      style={press.style}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      className={`${classes} active:opacity-70`}
    >
      {children}
    </AnimatedPressable>
  )
}
