import { colors } from "@/constants/colors"
import { NativeStackNavigationOptions } from "expo-router"

// Pushed screens draw their own NavBar, so the native header is off. Swipe back stays on.
export const stackScreenOptions: NativeStackNavigationOptions = {
  headerShown: false,
  gestureEnabled: true,
  contentStyle: { backgroundColor: colors.ground },
}

// The tab bar: its height above the bottom safe area, and the least space kept under it
export const TAB_BAR_HEIGHT = 62
export const TAB_BAR_MIN_BOTTOM = 10
