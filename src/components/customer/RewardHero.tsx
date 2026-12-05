import { Rays } from "@/components/customer/Rays"
import { Drawing } from "@/components/drawings/Drawing"
import { AppText } from "@/components/ui/AppText"
import { Reward } from "@/types"
import { rewardCostLine } from "@/utils/customerRewards"
import { rewardDrawing } from "@/utils/drawings"
import { Image, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

type Props = {
  reward: Reward
  // Skipped when not known
  storeName?: string
}

const PICTURE = 148
// The picture and the marks around it
const STAGE = PICTURE + 70

// The top of the reward screen: the picture on a white circle with marks around it, the name,
// the shop and one line about it
export const RewardHero = ({ reward, storeName }: Props) => {
  const insets = useSafeAreaInsets()
  const description = reward.description.trim()

  return (
    <View className="items-center px-5" style={{ paddingTop: insets.top + 40 }}>
      <View className="items-center justify-center" style={{ width: STAGE, height: STAGE }}>
        <View className="absolute inset-0" pointerEvents="none">
          <Rays size={STAGE} radius={PICTURE / 2} gap={10} />
        </View>
        <View
          className="items-center justify-center overflow-hidden rounded-full border-[1.5px] border-line-2 bg-surface"
          style={{ width: PICTURE, height: PICTURE }}
        >
          {/* The photo covers the drawing. While it loads, or if it fails, the drawing shows. */}
          <Drawing name={rewardDrawing(reward)} size={92} />
          {!!reward.config.image_path && (
            <Image
              source={{ uri: reward.config.image_path }}
              className="absolute inset-0 h-full w-full"
              accessibilityIgnoresInvertColors
            />
          )}
        </View>
      </View>

      <AppText
        weight="black"
        accessibilityRole="header"
        numberOfLines={2}
        adjustsFontSizeToFit
        className="mt-1 text-center text-[32px] leading-[38px] tracking-[-0.4px]"
      >
        {reward.title}
      </AppText>
      {!!storeName && (
        <AppText weight="bold" numberOfLines={1} className="mt-1 text-center text-[16px] text-ink-2">
          {storeName}
        </AppText>
      )}
      <AppText className="mt-2 text-center text-[16px] leading-[22px]">{description || rewardCostLine(reward)}</AppText>
    </View>
  )
}
