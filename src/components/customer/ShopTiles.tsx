import { ShopTile } from "@/components/customer/ShopTile"
import { WheelDrawing } from "@/components/drawings/WheelDrawing"
import { colors } from "@/constants/colors"
import { Ionicons } from "@expo/vector-icons"
import { View } from "react-native"

type Props = {
  // False when the shop has no ready wheel: only History shows, at full width
  hasWheel: boolean
  // Under "Prize wheel": the wait or the prizes waiting, null for none
  wheelLine: string | null
  onOpenHistory: () => void
  onOpenWheel: () => void
}

// The History and Prize wheel buttons side by side
export const ShopTiles = ({ hasWheel, wheelLine, onOpenHistory, onOpenWheel }: Props) => (
  <View className="mx-4 flex-row gap-3">
    <ShopTile
      label="History"
      picture={<Ionicons name="document-text-outline" size={34} color={colors.ink} />}
      className="bg-mint"
      onPress={onOpenHistory}
    />
    {hasWheel && (
      <ShopTile
        label="Prize wheel"
        line={wheelLine}
        picture={
          <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            <WheelDrawing size={52} />
          </View>
        }
        className="bg-blush"
        onPress={onOpenWheel}
      />
    )}
  </View>
)
