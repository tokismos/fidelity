import { Drawing } from "@/components/drawings/Drawing"
import { AppText } from "@/components/ui/AppText"
import { DRAWINGS } from "@/constants/drawings"
import { DrawingName } from "@/types"
import { Pressable, View } from "react-native"

type Props = {
  label: string
  value: DrawingName | null
  onChange: (name: DrawingName) => void
  // Small help line under the grid
  hint?: string
}

// A label and a grid of every built in drawing. The picked one gets an ink border and a butter fill.
export const PicturePicker = ({ label, value, onChange, hint }: Props) => (
  <View>
    <AppText weight="bold" className="mx-1 mb-[6px] text-[13px]">
      {label}
    </AppText>
    <View className="flex-row flex-wrap gap-2">
      {DRAWINGS.map((drawing) => {
        const selected = drawing.name === value

        return (
          <Pressable
            key={drawing.name}
            onPress={() => onChange(drawing.name)}
            accessibilityRole="button"
            accessibilityLabel={drawing.label}
            accessibilityState={{ selected }}
            className={`h-16 w-16 items-center justify-center rounded-2xl ${
              selected ? "border-2 border-ink bg-butter" : "border-[1.5px] border-line bg-surface"
            }`}
          >
            <Drawing name={drawing.name} size={44} />
          </Pressable>
        )
      })}
    </View>
    {hint && <AppText className="mx-1 mt-[6px] text-[13px] text-ink-2">{hint}</AppText>}
  </View>
)
