import { TabBarBackground } from "@/components/TabBarBackground"
import { colors } from "@/constants/colors"
import { fonts } from "@/constants/fonts"
import { TAB_BAR_MIN_BOTTOM, TAB_BAR_PILL_HEIGHT, TAB_BAR_TOP_GAP } from "@/constants/navigation"
import { useSafeAreaInsets } from "react-native-safe-area-context"

// Tab bar of both roles: a floating white pill on the cream ground, brown labels.
// The bar itself is see through; TabBarBackground draws the pill.
export const useTabScreenOptions = () => {
  const insets = useSafeAreaInsets()
  const bottom = Math.max(insets.bottom, TAB_BAR_MIN_BOTTOM)

  return {
    headerShown: false,
    tabBarActiveTintColor: colors.ink,
    tabBarInactiveTintColor: colors.ink2,
    tabBarLabelStyle: { fontFamily: fonts.bold, fontSize: 12 },
    tabBarBackground: () => <TabBarBackground />,
    tabBarStyle: {
      backgroundColor: colors.ground,
      borderTopWidth: 0,
      elevation: 0,
      shadowOpacity: 0,
      height: TAB_BAR_TOP_GAP + TAB_BAR_PILL_HEIGHT + bottom,
      paddingTop: TAB_BAR_TOP_GAP + 6,
      paddingBottom: bottom + 6,
      paddingHorizontal: 16,
    },
  }
}
