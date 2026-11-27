import { StopState, StorePathNode } from "@/components/customer/StorePathNode"
import { AppText } from "@/components/ui/AppText"
import { Pressable, View } from "react-native"

type Props = {
  // reached: a reward the customer can get. here: the customer. upcoming: a reward not reached yet
  state: StopState
  title: string
  value: number
  width: number
  onPress?: () => void
}

// One stop of the horizontal path: its node on the dotted line, the name and the points under it
export const StorePathStop = ({ state, title, value, width, onPress }: Props) => {
  const content = (
    <>
      <StorePathNode state={state} />
      <View className={`mt-1 items-center self-stretch rounded-2xl px-1 py-1.5 ${state === "here" ? "bg-peach" : ""}`}>
        <View className="min-h-[36px] justify-center">
          <AppText weight="bold" numberOfLines={2} className="text-center text-[14px] leading-[18px]">
            {title}
          </AppText>
        </View>
        <AppText weight="black" tabular className="text-center text-[20px] leading-[24px]">
          {value}
        </AppText>
      </View>
    </>
  )

  if (!onPress) {
    return (
      <View style={{ width }} className="px-1" accessible accessibilityLabel={`${title}, ${value} points`}>
        {content}
      </View>
    )
  }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${value} points${state === "reached" ? ", ready" : ""}`}
      style={{ width }}
      className="px-1 active:opacity-70"
    >
      {content}
    </Pressable>
  )
}
