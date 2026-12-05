import { AppText } from "@/components/ui/AppText"
import { View } from "react-native"

type Props = {
  // The number, or a short count like "6/10"
  value: number | string
  // Small word after the number, e.g. "pts"
  unit?: string
  // sun: the default yellow tag. soft: a quiet grey tag, for a value that is not reached yet
  tone?: "sun" | "soft"
  size?: "m" | "l"
}

// A pill holding a number in the number font. Yellow means a value the customer has or can win.
// Its height comes from the text (34, or 44 for size l), so it grows with the phone's text size.
export const NumberTag = ({ value, unit, tone = "sun", size = "m" }: Props) => (
  <View
    className={`shrink-0 flex-row items-baseline justify-center gap-1 rounded-full ${tone === "sun" ? "bg-sun" : "bg-sunk"} ${
      size === "l" ? "min-w-[72px] px-4 pb-3 pt-[10px]" : "min-w-[56px] px-3 py-2"
    }`}
  >
    <AppText
      weight="black"
      tabular
      className={size === "l" ? "text-[17px] leading-[22px]" : "text-[13px] leading-[18px]"}
    >
      {value}
    </AppText>
    {unit && (
      <AppText weight="bold" className={size === "l" ? "text-[14px] leading-[22px]" : "text-[12px] leading-[18px]"}>
        {unit}
      </AppText>
    )}
  </View>
)
