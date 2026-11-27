import { shadows } from "@/constants/colors"
import { TAB_BAR_PILL_HEIGHT, TAB_BAR_TOP_GAP } from "@/constants/navigation"
import { View } from "react-native"

// The white pill behind the tab buttons. It fills the tab bar, which has the ground color.
export const TabBarBackground = () => (
  <View className="flex-1 bg-ground">
    <View
      className="absolute left-4 right-4 rounded-full border-[1.5px] border-line bg-surface"
      style={[{ top: TAB_BAR_TOP_GAP, height: TAB_BAR_PILL_HEIGHT }, shadows.tabBar]}
    />
  </View>
)
