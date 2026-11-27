import { Sparks } from "@/components/drawings/Sparks"
import { AppText } from "@/components/ui/AppText"
import { View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

type Props = {
  title: string
}

// The centered header of a customer tab screen, with spark marks on both sides.
// It includes the top safe area.
export const SparkTitle = ({ title }: Props) => {
  const insets = useSafeAreaInsets()

  return (
    <View className="flex-row items-center justify-center gap-2 px-5 pb-2" style={{ paddingTop: insets.top + 10 }}>
      <Sparks side="left" />
      <AppText
        weight="black"
        accessibilityRole="header"
        numberOfLines={1}
        className="shrink text-[34px] leading-[40px]"
      >
        {title}
      </AppText>
      <Sparks side="right" />
    </View>
  )
}
