import { HeroBlob } from "@/components/customer/HeroBlob"
import { Drawing } from "@/components/drawings/Drawing"
import { Heart } from "@/components/drawings/Heart"
import { Sparks } from "@/components/drawings/Sparks"
import { AppText } from "@/components/ui/AppText"
import { Reward } from "@/types"
import { rewardCostLine } from "@/utils/customerRewards"
import { rewardDrawing } from "@/utils/drawings"
import { Image, View, useWindowDimensions } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

type Props = {
  reward: Reward
  // Skipped when not known
  storeName?: string
}

const PICTURE_SIZE = 150

// The top of the reward screen: the picture on a pink cloud, the shop, the name and one line about it
export const RewardHero = ({ reward, storeName }: Props) => {
  const insets = useSafeAreaInsets()
  const { width } = useWindowDimensions()
  const description = reward.description.trim()

  return (
    <View className="items-center">
      <View className="items-center self-stretch" style={{ paddingTop: insets.top + 16, minHeight: insets.top + 190 }}>
        <HeroBlob width={width} height={insets.top + 190} />
        <View style={{ width: PICTURE_SIZE, height: PICTURE_SIZE }}>
          {reward.config.image_path ? (
            <View className="h-full w-full overflow-hidden rounded-full border-[3px] border-ink bg-surface">
              <Image
                source={{ uri: reward.config.image_path }}
                className="h-full w-full"
                accessibilityIgnoresInvertColors
              />
            </View>
          ) : (
            <Drawing name={rewardDrawing(reward)} size={PICTURE_SIZE} />
          )}
          <View className="absolute -left-14 top-10">
            <Heart size={34} tilt={-18} />
          </View>
          <View className="absolute -right-14 bottom-6">
            <Heart size={30} tilt={14} />
          </View>
        </View>
      </View>

      {!!storeName && (
        <View className="mt-2 h-9 justify-center rounded-full bg-butter px-4">
          <AppText weight="bold" numberOfLines={1} className="text-[18px]">
            {storeName}
          </AppText>
        </View>
      )}

      <View className="mt-3 flex-row items-center justify-center gap-2 px-4">
        <Sparks side="left" size={32} />
        <AppText
          weight="black"
          accessibilityRole="header"
          numberOfLines={2}
          adjustsFontSizeToFit
          className="shrink text-center text-[44px] leading-[50px]"
        >
          {reward.title}
        </AppText>
        <Sparks side="right" size={32} />
      </View>

      <AppText className="mt-1 px-6 text-center text-[18px]">{description || rewardCostLine(reward)}</AppText>
    </View>
  )
}
