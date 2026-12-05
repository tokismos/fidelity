import { AppText } from "@/components/ui/AppText"
import { Card } from "@/components/ui/Card"
import { PictureBadge } from "@/components/ui/PictureBadge"
import { colors } from "@/constants/colors"
import { shopDrawing } from "@/utils/drawings"
import { Ionicons } from "@expo/vector-icons"
import { Image, View } from "react-native"

type Props = {
  name: string
  // The saved picture name of the store
  picture: string | null
  imageUrl: string | null
  onPress: () => void
}

// The store picture, name and photo at the top of the Store tab. Opens the name, picture and photo sheet.
export const StoreProfileRow = ({ name, picture, imageUrl, onPress }: Props) => (
  <Card onPress={onPress} accessibilityLabel={`${name}, name, picture and photo`}>
    <View className="flex-row items-center gap-3 py-[14px] pl-[14px] pr-3">
      <PictureBadge name={shopDrawing(picture)} tone="leaf" size={64} />
      <View className="min-w-0 flex-1">
        <AppText weight="bold" numberOfLines={2} className="text-[19px] leading-[23px]">
          {name}
        </AppText>
        <AppText numberOfLines={2} className="text-[14px] text-ink-2">
          Name, picture and photo
        </AppText>
      </View>
      {imageUrl && (
        <Image source={{ uri: imageUrl }} className="h-12 w-12 rounded-full bg-sunk" accessibilityIgnoresInvertColors />
      )}
      <Ionicons name="chevron-forward" size={20} color={colors.ink3} />
    </View>
  </Card>
)
