import { AppText } from "@/components/ui/AppText"
import { ReactNode, useEffect, useMemo, useRef } from "react"
import {
  KeyboardAvoidingView,
  Modal,
  PanResponder,
  Pressable,
  ScrollView,
  useWindowDimensions,
  View,
} from "react-native"
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated"
import { useSafeAreaInsets } from "react-native-safe-area-context"

type Props = {
  visible: boolean
  // Must hide the sheet: a tap outside and a drag down both call it
  onClose: () => void
  title: string
  subtitle?: string
  // Shown centered above the title. With it, the title and subtitle are centered too.
  icon?: ReactNode
  children: ReactNode
}

// A drag this far down, or a quick flick, closes the sheet
const CLOSE_DISTANCE = 90
const CLOSE_SPEED = 0.8

const BACK_IN_PLACE = { damping: 22, stiffness: 240 }

// Bottom sheet for one task: a title, at most 3 inputs and one main button.
// The scrim fades in, the sheet slides up, and it rides above the keyboard.
// Dragging its top (the small bar and the title) down closes it.
export const Sheet = ({ visible, onClose, title, subtitle, icon, children }: Props) => {
  const insets = useSafeAreaInsets()
  const { height } = useWindowDimensions()
  // How far the sheet sits below its place: the screen height while hidden, 0 when open
  const offset = useSharedValue(height)
  const sheetStyle = useAnimatedStyle(() => ({ transform: [{ translateY: offset.value }] }))

  useEffect(() => {
    offset.value = withTiming(visible ? 0 : height, { duration: visible ? 260 : 200 })
  }, [visible, height, offset])

  // The drag is set up once, so it reads the latest onClose from here
  const closeRef = useRef(onClose)
  useEffect(() => {
    closeRef.current = onClose
  }, [onClose])

  const drag = useMemo(
    () =>
      PanResponder.create({
        // Only a clear downward move, so taps and sideways moves pass through
        onMoveShouldSetPanResponder: (_, gesture) => gesture.dy > 6 && gesture.dy > Math.abs(gesture.dx),
        onPanResponderMove: (_, gesture) => {
          offset.value = Math.max(0, gesture.dy)
        },
        onPanResponderRelease: (_, gesture) => {
          if (gesture.dy > CLOSE_DISTANCE || gesture.vy > CLOSE_SPEED) closeRef.current()
          else offset.value = withSpring(0, BACK_IN_PLACE)
        },
        onPanResponderTerminate: () => {
          offset.value = withSpring(0, BACK_IN_PLACE)
        },
      }),
    [offset],
  )

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
      navigationBarTranslucent
    >
      <KeyboardAvoidingView behavior="padding" className="flex-1 justify-end">
        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close"
          className="absolute inset-0 bg-ink/45"
        />
        <Animated.View
          className="max-h-[92%] rounded-t-[32px] bg-ground px-4 pt-[10px]"
          style={[sheetStyle, { paddingBottom: Math.max(insets.bottom, 16) }]}
        >
          <View {...drag.panHandlers}>
            <View className="mx-auto mb-[14px] h-[5px] w-10 rounded-[3px] bg-line-2" />
            {icon && <View className="mb-[14px] mt-[6px] items-center">{icon}</View>}
            <AppText
              weight="black"
              accessibilityRole="header"
              className={`mx-1 text-[22px] tracking-[-0.3px] ${subtitle ? "" : "mb-4"} ${icon ? "text-center" : ""}`}
            >
              {title}
            </AppText>
            {subtitle && (
              <AppText
                className={`text-[14px] text-ink-2 ${icon ? "mx-6 mb-[14px] mt-[6px] text-center" : "mx-1 mb-4 mt-[2px]"}`}
              >
                {subtitle}
              </AppText>
            )}
          </View>
          <ScrollView className="grow-0" bounces={false} keyboardShouldPersistTaps="handled">
            {children}
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  )
}
