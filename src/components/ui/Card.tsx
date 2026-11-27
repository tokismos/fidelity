import { ReactNode } from "react"
import { Pressable, View } from "react-native"

type Props = {
  children: ReactNode
  onPress?: () => void
  accessibilityLabel?: string
  // Extra classes for spacing or padding. A `bg-` class replaces the white surface.
  className?: string
}

const HAS_BACKGROUND = /(^|\s)bg-/

// Warm white surface with 24 corners, a thin line and no shadow. A `bg-` class makes it a pastel card with no line.
export const Card = ({ children, onPress, accessibilityLabel, className = "" }: Props) => {
  const classes = `overflow-hidden rounded-[24px] ${
    HAS_BACKGROUND.test(className) ? "" : "border-[1.5px] border-line bg-surface"
  } ${className}`

  if (!onPress) return <View className={classes}>{children}</View>

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      className={`${classes} active:opacity-70`}
    >
      {children}
    </Pressable>
  )
}
