import { AppText } from "@/components/ui/AppText"
import { ReactNode } from "react"
import { Pressable } from "react-native"

type Props = {
  label: string
  // Small line under the label
  line?: string | null
  // The drawing or icon above the label
  picture: ReactNode
  // Pastel fill class, e.g. bg-mint
  className: string
  onPress: () => void
}

// A square pastel button at the bottom of the shop screen
export const ShopTile = ({ label, line, picture, className, onPress }: Props) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel={line ? `${label}, ${line}` : label}
    className={`min-h-[110px] flex-1 items-center justify-center rounded-[24px] px-3 py-3 active:opacity-70 ${className}`}
  >
    {picture}
    <AppText weight="bold" className="mt-1 text-center text-[18px] leading-[22px]">
      {label}
    </AppText>
    {!!line && (
      <AppText numberOfLines={1} className="text-center text-[13px] leading-[17px] text-ink-2">
        {line}
      </AppText>
    )}
  </Pressable>
)
