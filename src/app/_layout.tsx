import "../../global.css"
import { AuthProvider } from "@/providers/AuthProvider"
import QueryProvider from "@/providers/QueryProvider"
import { useFonts } from "expo-font"
import { Stack } from "expo-router"
import * as SplashScreen from "expo-splash-screen"
import { StatusBar } from "expo-status-bar"
import { useEffect } from "react"

// Keep the splash screen up until the fonts are ready, so text never flashes in the system font
SplashScreen.preventAutoHideAsync()

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Gabarito_500Medium: require("../../assets/fonts/Gabarito_500Medium.ttf"),
    Gabarito_600SemiBold: require("../../assets/fonts/Gabarito_600SemiBold.ttf"),
    Gabarito_800ExtraBold: require("../../assets/fonts/Gabarito_800ExtraBold.ttf"),
    MartianMono_700Bold: require("../../assets/fonts/MartianMono_700Bold.ttf"),
    MartianMono_800ExtraBold: require("../../assets/fonts/MartianMono_800ExtraBold.ttf"),
  })
  const ready = fontsLoaded || !!fontError

  useEffect(() => {
    if (ready) SplashScreen.hideAsync()
  }, [ready])

  if (!ready) return null

  return (
    <AuthProvider>
      <QueryProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="admin" />
          <Stack.Screen name="user" />
        </Stack>
      </QueryProvider>
    </AuthProvider>
  )
}
