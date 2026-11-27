import { colors } from "@/constants/colors"
import { NativeStackNavigationOptions } from "expo-router"

// Pushed screens draw their own NavBar, so the native header is off. Swipe back stays on.
export const stackScreenOptions: NativeStackNavigationOptions = {
  headerShown: false,
  gestureEnabled: true,
  contentStyle: { backgroundColor: colors.ground },
}

// The floating tab bar: a white pill, 8 under the screen content
export const TAB_BAR_PILL_HEIGHT = 64
export const TAB_BAR_TOP_GAP = 8
// Space under the pill on phones with no home indicator
export const TAB_BAR_MIN_BOTTOM = 12
