import { colors } from "@/constants/colors"
import { ReactNode } from "react"
import { View } from "react-native"
import Svg, { Circle } from "react-native-svg"

type Props = {
  // How far along, from 0 to 1
  value: number
  size?: number
  strokeWidth?: number
  // What the ring measures, for screen readers, e.g. "42 of 60 points"
  accessibilityLabel: string
  // Shown in the middle of the ring
  children?: ReactNode
}

// A round track with a green arc that starts at the top and fills clockwise
export const ProgressRing = ({ value, size = 190, strokeWidth = 16, accessibilityLabel, children }: Props) => {
  const filled = Math.min(1, Math.max(0, value))
  const center = size / 2
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      className="items-center justify-center"
      style={{ width: size, height: size }}
    >
      <View className="absolute inset-0">
        <Svg width={size} height={size}>
          <Circle cx={center} cy={center} r={radius} stroke={colors.sunk} strokeWidth={strokeWidth} fill="none" />
          {filled > 0 && (
            <Circle
              cx={center}
              cy={center}
              r={radius}
              stroke={colors.leafBright}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              fill="none"
              strokeDasharray={`${circumference} ${circumference}`}
              strokeDashoffset={circumference * (1 - filled)}
              rotation={-90}
              origin={`${center}, ${center}`}
            />
          )}
        </Svg>
      </View>
      {children}
    </View>
  )
}
