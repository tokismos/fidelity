import { Drawing } from "@/components/drawings/Drawing"
import { AppText } from "@/components/ui/AppText"
import { DRAWING_GROUPS } from "@/constants/drawings"
import { DrawingGroupName, DrawingName } from "@/types"
import { drawingGroup } from "@/utils/drawings"
import { useState } from "react"
import { Pressable, ScrollView, View } from "react-native"

type Props = {
  label: string
  value: DrawingName | null
  onChange: (name: DrawingName) => void
  // The group shown first when nothing is picked yet: "shops" for a shop, "rewards" for a reward
  firstGroup?: DrawingGroupName
  // Small help line under the grid
  hint?: string
}

// A label, a row of groups and the pictures of the open group. The picked one gets a black ring and a yellow fill.
export const PicturePicker = ({ label, value, onChange, firstGroup = "rewards", hint }: Props) => {
  const [groupName, setGroupName] = useState<DrawingGroupName>(drawingGroup(value) ?? firstGroup)
  const group = DRAWING_GROUPS.find((item) => item.name === groupName) ?? DRAWING_GROUPS[0]

  return (
    <View>
      <AppText weight="bold" className="mx-1 mb-2 text-[14px]">
        {label}
      </AppText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        accessibilityRole="tablist"
        className="-mx-4 mb-3"
        contentContainerClassName="gap-2 px-4"
      >
        {DRAWING_GROUPS.map((item) => {
          const selected = item.name === group.name

          return (
            <Pressable
              key={item.name}
              onPress={() => setGroupName(item.name)}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              // 38 high, the hit area reaches 46
              hitSlop={{ top: 4, bottom: 4 }}
              className={`h-[38px] items-center justify-center rounded-full px-4 ${
                selected ? "bg-ink" : "border-[1.5px] border-line-2 bg-surface"
              }`}
            >
              <AppText weight="bold" className={`text-[14px] ${selected ? "text-white" : "text-ink"}`}>
                {item.title}
              </AppText>
            </Pressable>
          )
        })}
      </ScrollView>
      <View className="flex-row flex-wrap gap-2">
        {group.drawings.map((drawing) => {
          const selected = drawing.name === value

          return (
            <Pressable
              key={drawing.name}
              onPress={() => onChange(drawing.name)}
              accessibilityRole="button"
              accessibilityLabel={drawing.label}
              accessibilityState={{ selected }}
              className={`h-16 w-16 items-center justify-center rounded-[20px] ${
                selected ? "border-2 border-ink bg-sun-soft" : "border-[1.5px] border-line bg-surface"
              }`}
            >
              <Drawing name={drawing.name} size={42} />
            </Pressable>
          )
        })}
      </View>
      {hint && <AppText className="mx-1 mt-2 text-[13px] text-ink-2">{hint}</AppText>}
    </View>
  )
}
