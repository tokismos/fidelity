import { TabBarBackground } from "@/components/TabBarBackground"
import { colors } from "@/constants/colors"
import { fonts } from "@/constants/fonts"
import { TAB_BAR_HEIGHT, TAB_BAR_MIN_BOTTOM } from "@/constants/navigation"
import { useSafeAreaInsets } from "react-native-safe-area-context"

// Tab bar of both roles: a flat white bar with black labels. TabBarBackground draws the bar,
// TabBarIcon the black pill of the tab you are on.
export const useTabScreenOptions = () => {
  const insets = useSafeAreaInsets()
  const bottom = Math.max(insets.bottom, TAB_BAR_MIN_BOTTOM)

  return {
    headerShown: false,
    tabBarActiveTintColor: colors.ink,
    tabBarInactiveTintColor: colors.ink2,
    tabBarLabelStyle: { fontFamily: fonts.bold, fontSize: 12, marginTop: 4 },
    tabBarBackground: () => <TabBarBackground />,
    tabBarStyle: {
      backgroundColor: colors.surface,
      borderTopWidth: 0,
      elevation: 0,
      shadowOpacity: 0,
      height: TAB_BAR_HEIGHT + bottom,
      paddingTop: 8,
      paddingBottom: bottom,
    },
  }
}
