import { Heart } from "@/components/drawings/Heart"
import { Sparks } from "@/components/drawings/Sparks"
import { AppText } from "@/components/ui/AppText"
import { View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

type Props = {
  firstName: string
  title: string
}

// The top of "My cards": "Hi Maya" on a pink marker stroke, then the big title. It includes the top safe area.
export const Greeting = ({ firstName, title }: Props) => {
  const insets = useSafeAreaInsets()

  return (
    <View className="px-5 pb-[6px]" style={{ paddingTop: insets.top + 10 }}>
      <View className="flex-row items-center">
        <Sparks side="left" size={30} />
        <View className="ml-1 shrink -rotate-1 rounded-[18px] bg-blush px-3 py-[2px]">
          <AppText weight="black" numberOfLines={1} className="text-[32px] leading-[40px] tracking-[-0.6px]">
            Hi {firstName}
          </AppText>
        </View>
        <View className="ml-3">
          <Heart size={30} tilt={12} />
        </View>
      </View>
      <AppText
        weight="black"
        accessibilityRole="header"
        numberOfLines={1}
        className="mt-2 text-[34px] leading-[42px] tracking-[-0.6px]"
      >
        {title}
      </AppText>
    </View>
  )
}
