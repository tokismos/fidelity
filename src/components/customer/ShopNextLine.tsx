import { AppText } from "@/components/ui/AppText"

type Props = {
  // The number shown in bold before the text, e.g. the points left
  count?: number
  text: string
  centered?: boolean
}

// What comes next on a shop card, the number in bold: "8 to Free pastry"
export const ShopNextLine = ({ count, text, centered = false }: Props) => (
  <AppText numberOfLines={2} className={`text-[15px] text-ink-2 ${centered ? "text-center" : ""}`}>
    {count !== undefined && (
      <AppText weight="bold" tabular className="text-[15px] text-ink">
        {count}
      </AppText>
    )}
    {text}
  </AppText>
)
