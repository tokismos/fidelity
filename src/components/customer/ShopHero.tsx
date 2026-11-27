import { StorefrontDrawing } from "@/components/drawings/StorefrontDrawing"
import { FloatingBackButton } from "@/components/ui/FloatingBackButton"
import { DrawingName } from "@/types"
import { useWindowDimensions, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

type Props = {
  picture: DrawingName
}

// Top of the shop screen: the shop front across the full width, under the status bar, with the back button
export const ShopHero = ({ picture }: Props) => {
  const { width } = useWindowDimensions()
  const insets = useSafeAreaInsets()

  return (
    <View style={{ paddingTop: insets.top }}>
      <StorefrontDrawing width={width} picture={picture} />
      <FloatingBackButton />
    </View>
  )
}
