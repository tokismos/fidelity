import { View } from "react-native"

type Props = {
  // How far along, from 0 to 1
  value: number
  // What the bar measures, for screen readers, e.g. "18 of 26 points"
  accessibilityLabel?: string
}

// A round white track with a green fill: the way to the next reward
export const ProgressBar = ({ value, accessibilityLabel }: Props) => {
  const filled = Math.min(1, Math.max(0, value))

  return (
    <View
      accessible={!!accessibilityLabel}
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      className="h-[14px] overflow-hidden rounded-full border-[1.5px] border-ink/15 bg-surface"
    >
      <View className="h-full rounded-full bg-leaf-mid" style={{ width: `${filled * 100}%` }} />
    </View>
  )
}
