import { AppText } from "@/components/ui/AppText"
import { NumberTag } from "@/components/ui/NumberTag"
import { initials } from "@/utils/text"
import { View } from "react-native"

type Props = {
  name: string
  // Shown under the name when the name is not already the email
  email?: string | null
  points: number
}

// Who is at the counter: their initials on a purple circle, their name, and their points on a yellow tag
export const CustomerHeader = ({ name, email, points }: Props) => (
  <View
    accessible
    accessibilityLabel={`${name}, ${points} ${points === 1 ? "point" : "points"}`}
    className="mx-4 flex-row items-center gap-3 border-b-[1.5px] border-line pb-4 pt-2"
  >
    <View className="h-14 w-14 items-center justify-center rounded-full bg-grape">
      <AppText weight="black" maxFontSizeMultiplier={1.2} className="text-[20px] text-white">
        {initials(name)}
      </AppText>
    </View>
    <View className="min-w-0 flex-1">
      <AppText weight="bold" numberOfLines={1} className="text-[22px] leading-[26px]">
        {name}
      </AppText>
      {!!email && email !== name && (
        <AppText numberOfLines={1} className="text-[14px] leading-[18px] text-ink-2">
          {email}
        </AppText>
      )}
    </View>
    <NumberTag value={points} unit="pts" size="l" />
  </View>
)
