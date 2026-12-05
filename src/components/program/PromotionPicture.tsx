import { Drawing } from "@/components/drawings/Drawing"

type Props = {
  // 2 for double points, 3 for triple points
  multiplier: number
  size?: number
}

// The picture of a promotion: the green "x2" badge or the purple "x3" badge
export const PromotionPicture = ({ multiplier, size = 48 }: Props) => (
  <Drawing name={multiplier === 3 ? "triple" : "double"} size={size} />
)
