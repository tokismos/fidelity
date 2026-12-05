import { Rays } from "@/components/customer/Rays"
import { AppText } from "@/components/ui/AppText"
import { Button } from "@/components/ui/Button"
import { Chip } from "@/components/ui/Chip"
import { PictureBadge } from "@/components/ui/PictureBadge"
import { WHEEL_SPIN_DAYS } from "@/constants/wheel"
import {
  WHEEL_REVEAL,
  WHEEL_REVEAL_FALL_FRAME,
  WHEEL_REVEAL_PRIZE,
  WHEEL_REVEAL_PRIZE_FRAME,
} from "@/constants/wheelMascotClips"
import { WheelWin } from "@/types"
import * as Haptics from "expo-haptics"
import { Image as GifImage } from "expo-image"
import { useEffect, useRef, useState } from "react"
import { Image, Modal, useWindowDimensions, View } from "react-native"
import Animated, {
  cancelAnimation,
  Easing,
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated"
import { useSafeAreaInsets } from "react-native-safe-area-context"

type Props = {
  visible: boolean
  // Kept after closing, so nothing changes while the screen fades out
  win: WheelWin | null
  storeName: string | undefined
  onClose: () => void
  onShowCode: () => void
}

// Side of the prize, and of the square around it that also holds the marks
const PRIZE = 112
const PRIZE_CANVAS = PRIZE + 56

// Biggest frame, and the room kept under it for the text and the buttons.
// The frame can be wider than the screen: the mascot stays in the middle and the far stars fly off the sides.
const MAX_FRAME = 460
const TEXT_ROOM = 250

// Timing, in ms, counted from the moment the GIF is loaded and starts to play
const TEXT_DELAY_MS = 520
const TEXT_FADE_MS = 280

const PRIZE_AT_MS = WHEEL_REVEAL_PRIZE_FRAME * WHEEL_REVEAL.frameMs
// The GIF stays on its last frame for a minute, so it never starts again while it is looked at.
// The still picture takes its place well after the end, because a slow phone plays the GIF slower than it should.
const OVER_AT_MS = WHEEL_REVEAL.frames * WHEEL_REVEAL.frameMs * 2
// The prize flies up and goes a little past the top of its way
const PRIZE_MS = 560
const PRIZE_EASING = Easing.out(Easing.back(1.6))
// Then it comes down to its place, while the mascot falls back to the ground
const SETTLE_AT_MS = WHEEL_REVEAL_FALL_FRAME * WHEEL_REVEAL.frameMs
const SETTLE_MS = 520
const SETTLE_EASING = Easing.inOut(Easing.quad)

// Shown when the wheel stops, over the whole screen. The wheel already told the prize, so this is short:
// Kado jumps with both arms up in a burst of stars and the prize flies up from it, then comes down a little
// as Kado lands. Then the text and the buttons say what was won.
// With less motion Kado already has its arms up and the prize is already in its place.
export const WheelPrizeReveal = ({ visible, win, storeName, onClose, onShowCode }: Props) => {
  const insets = useSafeAreaInsets()
  const { height } = useWindowDimensions()
  const reducedMotion = useReducedMotion()
  const isOpen = visible && !!win

  // 0 at the mascot, 1 at the top of its way
  const prize = useSharedValue(0)
  // 0 at the top of its way, 1 down in its place
  const settle = useSharedValue(0)
  const text = useSharedValue(0)
  // The GIF has played: the still picture of its last frame takes its place
  const [isOver, setIsOver] = useState(false)
  // The buttons can be pressed only once they show
  const [isRevealed, setIsRevealed] = useState(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const bottom = Math.max(insets.bottom, 16)
  const size = Math.round(Math.min(MAX_FRAME, height - insets.top - bottom - TEXT_ROOM))
  // How far under the top of its way the prize starts (at the bow of the mascot), and how far under it it ends
  const rise = (WHEEL_REVEAL_PRIZE.from - WHEEL_REVEAL_PRIZE.top) * size
  const drop = (WHEEL_REVEAL_PRIZE.to - WHEEL_REVEAL_PRIZE.top) * size

  // Every time it opens it starts over. With less motion everything is already in its place.
  useEffect(() => {
    if (!isOpen) return

    if (reducedMotion) {
      prize.value = 1
      settle.value = 1
      text.value = 1
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
      return
    }

    prize.value = 0
    settle.value = 0
    text.value = 0

    return () => {
      timers.current.forEach(clearTimeout)
      timers.current = []
      cancelAnimation(prize)
      cancelAnimation(settle)
      cancelAnimation(text)
      setIsOver(false)
      setIsRevealed(false)
    }
  }, [isOpen, reducedMotion, prize, settle, text])

  // The GIF plays as soon as it is loaded, so the prize, the text and the buzz are timed from that moment
  const play = () => {
    if (timers.current.length > 0) return

    prize.value = withDelay(PRIZE_AT_MS, withTiming(1, { duration: PRIZE_MS, easing: PRIZE_EASING }))
    settle.value = withDelay(SETTLE_AT_MS, withTiming(1, { duration: SETTLE_MS, easing: SETTLE_EASING }))
    text.value = withDelay(PRIZE_AT_MS + TEXT_DELAY_MS, withTiming(1, { duration: TEXT_FADE_MS }))
    timers.current = [
      // The phone buzzes once, when the prize comes out
      setTimeout(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success), PRIZE_AT_MS),
      setTimeout(() => setIsRevealed(true), PRIZE_AT_MS + TEXT_DELAY_MS),
      setTimeout(() => setIsOver(true), OVER_AT_MS),
    ]
  }

  const showsStill = isOver || reducedMotion

  const prizeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(prize.value, [0, 0.15], [0, 1], Extrapolation.CLAMP),
    transform: [{ translateY: (1 - prize.value) * rise + settle.value * drop }, { scale: 0.2 + 0.8 * prize.value }],
  }))
  // The marks around the prize come last, when it is almost in its place
  const marksStyle = useAnimatedStyle(() => ({
    opacity: interpolate(prize.value, [0.8, 1], [0, 1], Extrapolation.CLAMP),
  }))
  const textStyle = useAnimatedStyle(() => ({
    opacity: text.value,
    transform: [{ translateY: (1 - text.value) * 12 }],
  }))

  const isReward = win?.kind === "reward"
  const title = !win ? "" : win.kind === "points" ? `You won ${win.points} points` : `You won a ${win.title}`
  const subtitle = isReward
    ? `Show your code at ${storeName ?? "the counter"} to get it.`
    : "They are already on your card."

  return (
    <Modal visible={isOpen} animationType="fade" onRequestClose={onClose} statusBarTranslucent navigationBarTranslucent>
      <View className="flex-1 bg-ground" style={{ paddingTop: insets.top, paddingBottom: bottom }}>
        <View className="flex-1 items-center justify-center">
          <View
            style={{ width: size, height: size }}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          >
            {/* expo-image and not the Image of React Native, which shows only the first frame of a GIF on Android */}
            {!showsStill && (
              <View className="absolute left-0 top-0">
                <GifImage source={WHEEL_REVEAL.animation} onLoad={play} style={{ width: size, height: size }} />
              </View>
            )}
            {/* Always there, so it is ready when the GIF ends */}
            <Image
              source={WHEEL_REVEAL.still}
              className={`absolute left-0 top-0 ${showsStill ? "" : "opacity-0"}`}
              style={{ width: size, height: size }}
            />
            <Animated.View
              className="absolute items-center justify-center"
              style={[
                {
                  left: WHEEL_REVEAL_PRIZE.x * size - PRIZE_CANVAS / 2,
                  top: WHEEL_REVEAL_PRIZE.top * size - PRIZE_CANVAS / 2,
                  width: PRIZE_CANVAS,
                  height: PRIZE_CANVAS,
                },
                prizeStyle,
              ]}
            >
              <Animated.View className="absolute inset-0" style={marksStyle}>
                <Rays size={PRIZE_CANVAS} radius={PRIZE / 2} gap={8} count={14} />
              </Animated.View>
              {win?.kind === "reward" && <PictureBadge name={win.picture} tone="sun" size={PRIZE} />}
              {win?.kind === "points" && (
                <View
                  className="items-center justify-center rounded-full bg-sun px-2"
                  style={{ width: PRIZE, height: PRIZE }}
                >
                  <AppText
                    weight="black"
                    tabular
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    maxFontSizeMultiplier={1}
                    className="text-[26px] leading-[32px]"
                  >
                    +{win.points}
                  </AppText>
                  <AppText weight="bold" maxFontSizeMultiplier={1} className="text-[13px] leading-[16px]">
                    points
                  </AppText>
                </View>
              )}
            </Animated.View>
          </View>
        </View>

        <Animated.View className="px-4" style={textStyle} pointerEvents={isRevealed || reducedMotion ? "auto" : "none"}>
          <AppText weight="black" accessibilityRole="header" className="text-center text-[24px] tracking-[-0.3px]">
            {title}
          </AppText>
          <AppText className="mx-6 mt-[6px] text-center text-[14px] text-ink-2">{subtitle}</AppText>
          <View className="my-[18px] items-center">
            <Chip label={`Next spin in ${WHEEL_SPIN_DAYS} days`} tone="soft" icon="time-outline" />
          </View>
          <View className="gap-[10px]">
            {isReward && <Button title="Show my code" icon="qr-code-outline" onPress={onShowCode} />}
            <Button title="Close" variant="line" onPress={onClose} />
          </View>
        </Animated.View>
      </View>
    </Modal>
  )
}
