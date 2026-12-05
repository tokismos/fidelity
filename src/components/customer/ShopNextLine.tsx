import { AppText } from "@/components/ui/AppText"

type Props = {
  // The number shown in bold before the text, e.g. the points left
  count?: number
  text: string
}

// What comes next in a shop, the number in bold: "8 to Free pastry"
export const ShopNextLine = ({ count, text }: Props) => (
  <AppText numberOfLines={2} className="text-[14px] leading-[19px] text-ink-2">
    {count !== undefined && (
      <AppText weight="bold" className="text-[14px] leading-[19px] text-ink">
        {count}
      </AppText>
    )}
    {text}
  </AppText>
)
