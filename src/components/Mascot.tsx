import { MASCOT_ANIMATION, MASCOT_IMAGE } from "@/constants/mascotImages"
import { MascotName } from "@/types"
import { Image as GifImage } from "expo-image"
import { useEffect } from "react"
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from "react-native-reanimated"

type Props = {
  name: MascotName
  size?: number
  // No movement: for a list with several mascots, where they would all bob together
  still?: boolean
}

// How far it floats up, as a part of its size
const FLOAT = 0.03

// Kado, the gift box mascot, by name. It pops in, then floats gently up and down.
// A picture that has its own animation plays it and does not float.
// It only decorates: the text beside it says what it is.
export const Mascot = ({ name, size = 140, still = false }: Props) => {
  const reducedMotion = useReducedMotion()
  const moves = !still && !reducedMotion
  const animation = moves ? MASCOT_ANIMATION[name] : undefined
  const pop = useSharedValue(moves ? 0 : 1)
  const float = useSharedValue(0)

  useEffect(() => {
    if (!moves) return
    pop.value = withSpring(1, { damping: 11, stiffness: 160 })
    if (animation) return
    float.value = withRepeat(withTiming(1, { duration: 1300, easing: Easing.inOut(Easing.quad) }), -1, true)
  }, [moves, animation, pop, float])

  const style = useAnimatedStyle(() => ({
    opacity: Math.min(1, pop.value * 2),
    transform: [{ translateY: -float.value * size * FLOAT }, { scale: 0.7 + 0.3 * pop.value }],
  }))

  // A GIF goes through expo-image: the Image of React Native shows only its first frame on Android
  if (animation) {
    return (
      <Animated.View
        style={[{ width: size, height: size }, style]}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <GifImage source={animation} style={{ width: size, height: size }} contentFit="contain" />
      </Animated.View>
    )
  }

  return (
    <Animated.Image
      source={MASCOT_IMAGE[name]}
      style={[{ width: size, height: size }, style]}
      resizeMode="contain"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    />
  )
}
