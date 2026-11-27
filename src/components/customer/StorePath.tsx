import { STOP_LINE_Y, STOP_NODE_HEIGHT } from "@/components/customer/StorePathNode"
import { StorePathStop } from "@/components/customer/StorePathStop"
import { AppText } from "@/components/ui/AppText"
import { Card } from "@/components/ui/Card"
import { colors } from "@/constants/colors"
import { PathModel, pathSteps } from "@/utils/path"
import { ScrollView, useWindowDimensions, View } from "react-native"
import Svg, { Line } from "react-native-svg"

type Props = {
  path: PathModel
  points: number
  onOpenReward: (rewardId: string) => void
}

const MIN_STOP_WIDTH = 78
// Card side margins (16 + 16), its line (1.5 + 1.5) and the row padding (12 + 12)
const SIDE_SPACE = 32 + 3 + 24

// The customer's path in a shop: the points rewards from cheap to expensive, with the customer at their place.
// Nothing when the shop has no points reward.
export const StorePath = ({ path, points, onOpenReward }: Props) => {
  const { width } = useWindowDimensions()
  const steps = pathSteps(path)
  if (steps.length === 0) return null

  const stopWidth = Math.max(MIN_STOP_WIDTH, (width - SIDE_SPACE) / steps.length)
  const rowWidth = stopWidth * steps.length

  return (
    <Card className="mx-4 py-4">
      <AppText weight="bold" accessibilityRole="header" className="px-4 text-[20px] leading-[24px]">
        Your path
      </AppText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mt-2"
        contentContainerStyle={{ paddingHorizontal: 12 }}
      >
        <View style={{ width: rowWidth }}>
          <View className="absolute left-0 top-0" pointerEvents="none">
            <Svg width={rowWidth} height={STOP_NODE_HEIGHT}>
              <Line
                x1={stopWidth / 2}
                y1={STOP_LINE_Y}
                x2={rowWidth - stopWidth / 2}
                y2={STOP_LINE_Y}
                stroke={colors.ink}
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeDasharray="1 7"
              />
            </Svg>
          </View>
          <View className="flex-row">
            {steps.map((step) =>
              step.kind === "here" ? (
                <StorePathStop key="here" state="here" title="You are here" value={points} width={stopWidth} />
              ) : (
                <StorePathStop
                  key={step.item.reward.id}
                  state={step.isReached ? "reached" : "upcoming"}
                  title={step.item.reward.title}
                  value={step.item.progress.target}
                  width={stopWidth}
                  onPress={() => onOpenReward(step.item.reward.id)}
                />
              ),
            )}
          </View>
        </View>
      </ScrollView>
    </Card>
  )
}
