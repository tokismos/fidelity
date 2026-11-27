import { WheelDrawing } from "@/components/drawings/WheelDrawing"
import { AppText } from "@/components/ui/AppText"
import { Pressable, View } from "react-native"

type Props = {
  onPress: () => void
}

// Yellow banner shown when the customer can spin the prize wheel now
export const WheelBanner = ({ onPress }: Props) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel="You can spin the wheel"
    className="mx-4 flex-row items-center gap-3 rounded-[20px] bg-sun px-4 py-2 active:opacity-70"
  >
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <WheelDrawing size={44} />
    </View>
    <AppText weight="bold" className="flex-1 text-[17px] leading-[22px]">
      You can spin the wheel
    </AppText>
  </Pressable>
)
