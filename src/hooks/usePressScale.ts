import { useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated"

// Makes something shrink a little while a finger is on it, then spring back.
// Put `style` on an animated view and the two handlers on its Pressable.
export const usePressScale = (pressedScale = 0.96) => {
  const pressed = useSharedValue(0)

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - (1 - pressedScale) * pressed.value }],
  }))

  const onPressIn = () => {
    pressed.value = withTiming(1, { duration: 90 })
  }

  const onPressOut = () => {
    pressed.value = withSpring(0, { damping: 12, stiffness: 260 })
  }

  return { style, onPressIn, onPressOut }
}
