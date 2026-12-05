import { AppText } from "@/components/ui/AppText"
import { IconButton } from "@/components/ui/IconButton"
import { View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

type Props = {
  firstName: string
  onShowCode: () => void
}

// The top of the customer's first screen: their initial, "Hi, Maya" and the code button.
// It includes the top safe area.
export const HomeHeader = ({ firstName, onShowCode }: Props) => {
  const insets = useSafeAreaInsets()

  return (
    <View className="flex-row items-center gap-3 px-5 pb-1" style={{ paddingTop: insets.top + 10 }}>
      <View
        className="h-12 w-12 items-center justify-center rounded-full bg-leaf"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <AppText weight="black" className="text-[20px] leading-[24px] text-white">
          {firstName.charAt(0).toUpperCase()}
        </AppText>
      </View>
      <AppText
        weight="black"
        accessibilityRole="header"
        numberOfLines={1}
        className="min-w-0 flex-1 text-[24px] leading-[30px] tracking-[-0.3px]"
      >
        Hi, {firstName}
      </AppText>
      <IconButton icon="qr-code-outline" onPress={onShowCode} accessibilityLabel="Show my code" />
    </View>
  )
}
