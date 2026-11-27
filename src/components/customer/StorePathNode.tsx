import { PinDrawing } from "@/components/drawings/PinDrawing"
import { colors } from "@/constants/colors"
import { Ionicons } from "@expo/vector-icons"
import { ReactElement } from "react"
import { View } from "react-native"

export type StopState = "reached" | "here" | "upcoming"

type Props = {
  state: StopState
}

// Height of the node area of a stop, and where the dotted line crosses it
export const STOP_NODE_HEIGHT = 52
export const STOP_LINE_Y = 32

const NODE_TOP: Record<StopState, number> = {
  reached: STOP_LINE_Y - 13,
  here: 0,
  upcoming: STOP_LINE_Y - 12,
}

const NODE: Record<StopState, ReactElement> = {
  reached: (
    <View className="h-[26px] w-[26px] items-center justify-center rounded-full border-2 border-leaf bg-leaf-soft">
      <Ionicons name="checkmark" size={16} color={colors.leaf} />
    </View>
  ),
  here: <PinDrawing height={50} />,
  upcoming: <View className="h-6 w-6 rounded-full border-2 border-ink bg-surface" />,
}

// The mark of a stop on the dotted line: a green check, the pink pin or an open circle
export const StorePathNode = ({ state }: Props) => (
  <View className="items-center" style={{ height: STOP_NODE_HEIGHT, paddingTop: NODE_TOP[state] }}>
    {NODE[state]}
  </View>
)
