import { AppText } from "@/components/ui/AppText"
import { Pressable, View } from "react-native"

type Option<T extends string> = {
  value: T
  label: string
  // A number shown in a small circle after the label, e.g. how many rewards are ready
  count?: number
}

type Props<T extends string> = {
  options: Option<T>[]
  value: T
  onChange: (value: T) => void
}

// A grey pill holding the choices. The chosen one is a black pill.
export const Segmented = <T extends string>({ options, value, onChange }: Props<T>) => (
  <View accessibilityRole="tablist" className="flex-row rounded-full bg-sunk p-1">
    {options.map((option) => {
      const selected = option.value === value
      return (
        <Pressable
          key={option.value}
          onPress={() => onChange(option.value)}
          accessibilityRole="tab"
          accessibilityState={{ selected }}
          accessibilityLabel={option.count === undefined ? option.label : `${option.label}, ${option.count}`}
          // 40 high, the hit area reaches 48
          hitSlop={{ top: 4, bottom: 4 }}
          className={`h-10 flex-1 flex-row items-center justify-center gap-2 rounded-full px-2 ${
            selected ? "bg-ink" : ""
          }`}
        >
          {/* The pill has a fixed height, so its text grows only a little with the phone's text size */}
          <AppText
            weight="bold"
            numberOfLines={1}
            maxFontSizeMultiplier={1.3}
            className={`shrink text-[15px] ${selected ? "text-white" : "text-ink"}`}
          >
            {option.label}
          </AppText>
          {option.count !== undefined && (
            <View
              className={`h-[22px] min-w-[22px] items-center justify-center rounded-full px-[6px] ${
                selected ? "bg-sun" : "bg-surface"
              }`}
            >
              <AppText
                weight="bold"
                tabular
                maxFontSizeMultiplier={1.2}
                className="text-[13px] leading-[16px] text-ink"
              >
                {option.count}
              </AppText>
            </View>
          )}
        </Pressable>
      )
    })}
  </View>
)
