import { Sparks } from "@/components/drawings/Sparks"
import { AppText } from "@/components/ui/AppText"
import { View } from "react-native"

type Props = {
  points: number
}

// The customer's points in the shop, big and centered between two sparks
export const ShopPoints = ({ points }: Props) => {
  const label = points === 1 ? "point" : "points"

  return (
    <View className="flex-row items-center justify-center gap-2" accessible accessibilityLabel={`${points} ${label}`}>
      <Sparks side="left" size={32} />
      <View className="flex-row items-baseline gap-2">
        <AppText weight="black" tabular className="text-[64px] leading-[72px] tracking-[-1px]">
          {points}
        </AppText>
        <AppText weight="bold" className="text-[28px] leading-[34px]">
          {label}
        </AppText>
      </View>
      <Sparks side="right" size={32} />
    </View>
  )
}
