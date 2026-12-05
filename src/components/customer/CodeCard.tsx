import { Rays } from "@/components/customer/Rays"
import { QrCode } from "@/components/QrCode"
import { MASCOT_IMAGE } from "@/constants/mascotImages"
import { View } from "react-native"
import Animated, { FadeInDown } from "react-native-reanimated"

type Props = {
  // The customer's id, written in the code. Nothing is drawn inside the card until it is known.
  value: string | null
  // Side of the QR code
  size?: number
}

const PADDING = 20
// Room around the card for the marks
const MARKS = 30

// The mascot under the card, arms up. Its picture is 600 by 521, as wide as most of the card.
const HOLDER_WIDTH = 0.84
const HOLDER_RATIO = 521 / 600
// Where the flat of its hands is, from the top of its picture
const HANDS_TOP = 0.057
// How far the hands come over the bottom edge of the card
const GRIP = 3

// The customer's QR code on a white card, held up by the mascot like a sign.
// Short marks around the top and sides bring the eye to it. The code itself never moves, so it stays easy to scan.
export const CodeCard = ({ value, size = 210 }: Props) => {
  const card = size + PADDING * 2
  const canvas = card + MARKS * 2
  const holderWidth = Math.round(card * HOLDER_WIDTH)
  const holderHeight = Math.round(holderWidth * HOLDER_RATIO)

  return (
    <View className="items-center self-center" style={{ width: canvas }}>
      <View className="items-center justify-center" style={{ width: canvas, height: canvas }}>
        <View className="absolute inset-0" pointerEvents="none">
          {/* No marks under the card, where the mascot stands */}
          <Rays size={canvas} box={card / 2} gap={8} count={12} clear={[150, 180, 210]} />
        </View>
        <View
          className="items-center justify-center rounded-[28px] border-[1.5px] border-line-2 bg-white"
          style={{ width: card, height: card }}
        >
          {value && <QrCode value={value} size={size} />}
        </View>
      </View>
      {/* Pulled up so its hands sit just over the bottom edge of the card */}
      <Animated.Image
        entering={FadeInDown.duration(320)}
        source={MASCOT_IMAGE["code-hold"]}
        style={{
          width: holderWidth,
          height: holderHeight,
          marginTop: -(MARKS + holderHeight * HANDS_TOP + GRIP),
        }}
        resizeMode="contain"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      />
    </View>
  )
}
