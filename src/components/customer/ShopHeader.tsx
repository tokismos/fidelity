import { AppText } from "@/components/ui/AppText"
import { IconButton } from "@/components/ui/IconButton"
import { PictureBadge } from "@/components/ui/PictureBadge"
import { DrawingName, ShopTone } from "@/types"
import { router } from "expo-router"
import { View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

type Props = {
  name: string | undefined
  picture: DrawingName
  // The shop color, the same as on "Your cards"
  tone: ShopTone
  onOpenHistory: () => void
}

// Top of the shop screen: back and history buttons, then the shop name beside its picture.
// It includes the top safe area.
export const ShopHeader = ({ name, picture, tone, onOpenHistory }: Props) => {
  const insets = useSafeAreaInsets()

  return (
    <View className="px-4" style={{ paddingTop: insets.top + 4 }}>
      <View className="h-[52px] flex-row items-center justify-between">
        <IconButton icon="chevron-back" onPress={() => router.back()} accessibilityLabel="Back" />
        <IconButton icon="time-outline" onPress={onOpenHistory} accessibilityLabel="History" />
      </View>
      <View className="mt-2 flex-row items-center gap-3 px-1">
        <AppText
          weight="black"
          accessibilityRole="header"
          numberOfLines={2}
          className="min-w-0 flex-1 text-[30px] leading-[35px] tracking-[-0.4px]"
        >
          {name ?? ""}
        </AppText>
        <PictureBadge name={picture} tone={tone} size={64} />
      </View>
    </View>
  )
}
