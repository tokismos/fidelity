import { Drawing } from "@/components/drawings/Drawing"
import { SHOP_TONE_BORDER } from "@/constants/drawings"
import { DrawingName, ShopTone } from "@/types"
import { View } from "react-native"

type Props = {
  name: DrawingName
  // The shop color drawn as a ring around the picture. Without it the ring is a thin grey line.
  tone?: ShopTone
  size?: number
}

// A flat picture on a white circle. A shop wears its color as the ring.
export const PictureBadge = ({ name, tone, size = 52 }: Props) => (
  <View
    className={`items-center justify-center rounded-full bg-surface ${
      tone ? `border-[3px] ${SHOP_TONE_BORDER[tone]}` : "border-[1.5px] border-line-2"
    }`}
    style={{ width: size, height: size }}
  >
    <Drawing name={name} size={Math.round(size * 0.6)} />
  </View>
)
