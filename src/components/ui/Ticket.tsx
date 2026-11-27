import { colors } from "@/constants/colors"
import { ticketPath, TicketScallops } from "@/utils/ticketPath"
import { ReactNode, useState } from "react"
import { LayoutChangeEvent, Pressable, View } from "react-native"
import Svg, { Path } from "react-native-svg"

type Props = {
  children: ReactNode
  // topBottom: a coupon, like the QR code card. sides: a ticket, like a reward card
  scallops?: TicketScallops
  // Raw colors from `colors`. No stroke on pastel tickets.
  fill?: string
  stroke?: string
  onPress?: () => void
  accessibilityLabel?: string
  // Padding and spacing classes
  className?: string
}

// A card cut like a paper ticket: round corners and small half circle bites along two edges.
// The shape is drawn behind the content once the size is known.
export const Ticket = ({
  children,
  scallops = "sides",
  fill = colors.surface,
  stroke,
  onPress,
  accessibilityLabel,
  className = "",
}: Props) => {
  const [size, setSize] = useState({ width: 0, height: 0 })

  const measure = ({ nativeEvent }: LayoutChangeEvent) => {
    const { width, height } = nativeEvent.layout
    if (width !== size.width || height !== size.height) setSize({ width, height })
  }

  const content = (
    <>
      {size.width > 0 && (
        <View className="absolute inset-0" pointerEvents="none">
          <Svg width={size.width} height={size.height}>
            <Path
              d={ticketPath(size.width, size.height, scallops)}
              fill={fill}
              stroke={stroke ?? "none"}
              strokeWidth={stroke ? 1.5 : 0}
            />
          </Svg>
        </View>
      )}
      {children}
    </>
  )

  if (!onPress) {
    return (
      <View onLayout={measure} className={className}>
        {content}
      </View>
    )
  }

  return (
    <Pressable
      onLayout={measure}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      className={`${className} active:opacity-80`}
    >
      {content}
    </Pressable>
  )
}
