import { colors } from "@/constants/colors"
import { Ionicons } from "@expo/vector-icons"
import { ComponentProps } from "react"
import { View } from "react-native"

type Props = {
  name: ComponentProps<typeof Ionicons>["name"]
  focused: boolean
}

// A tab icon. The tab you are on sits in a black pill with a green icon.
export const TabBarIcon = ({ name, focused }: Props) => (
  <View className={`h-8 w-[52px] items-center justify-center rounded-full ${focused ? "bg-ink" : ""}`}>
    <Ionicons name={name} size={21} color={focused ? colors.leafBright : colors.ink} />
  </View>
)
