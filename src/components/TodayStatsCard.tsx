import { AppText } from "@/components/ui/AppText"
import { Card } from "@/components/ui/Card"
import { TodayStats } from "@/types"
import { View } from "react-native"

type Props = {
  // Missing while loading: each number shows a dash
  stats: TodayStats | null | undefined
  // Loading failed: a short line says so under the dashes
  hasError?: boolean
}

const ITEMS: { key: keyof TodayStats; label: string }[] = [
  { key: "customers", label: "customers" },
  { key: "points", label: "points given" },
  { key: "rewards", label: "rewards given" },
]

// Today's three numbers of the owner Home, side by side with thin dividers
export const TodayStatsCard = ({ stats, hasError = false }: Props) => (
  <Card className="py-5">
    <View className="flex-row">
      {ITEMS.map(({ key, label }, index) => (
        <View
          key={key}
          accessible
          accessibilityLabel={`${stats ? stats[key] : "Loading"} ${label}`}
          className={`min-w-0 flex-1 items-center px-2 ${index > 0 ? "border-l-[1.5px] border-line" : ""}`}
        >
          <AppText weight="black" tabular numberOfLines={1} adjustsFontSizeToFit className="text-[24px] leading-[32px]">
            {stats ? stats[key] : "–"}
          </AppText>
          <AppText numberOfLines={2} maxFontSizeMultiplier={1.4} className="text-center text-[13px] text-ink-2">
            {label}
          </AppText>
        </View>
      ))}
    </View>
    {hasError && !stats && (
      <AppText className="mt-3 px-4 text-center text-[13px] text-ink-2">{"Could not load today's numbers."}</AppText>
    )}
  </Card>
)
