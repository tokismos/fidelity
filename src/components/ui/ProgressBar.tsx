import { View } from "react-native"

type Props = {
  // How far along, from 0 to 1
  value: number
  // What the bar measures, for screen readers, e.g. "18 of 26 points"
  accessibilityLabel?: string
}

// A round grey track with a green fill: the way to the next reward
export const ProgressBar = ({ value, accessibilityLabel }: Props) => {
  const filled = Math.min(1, Math.max(0, value))

  return (
    <View
      accessible={!!accessibilityLabel}
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      className="h-[10px] overflow-hidden rounded-full bg-sunk"
    >
      <View className="h-full rounded-full bg-leaf-bright" style={{ width: `${filled * 100}%` }} />
    </View>
  )
}
