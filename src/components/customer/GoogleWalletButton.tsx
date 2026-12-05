import { RibbonLoader } from "@/components/ui/RibbonLoader"
import { useGetGoogleWalletLink } from "@/hooks/useGetGoogleWalletLink"
import { Id } from "@/types"
import * as Linking from "expo-linking"
import { Alert, Image, Platform, Pressable, View } from "react-native"

// Google's official "Add to Google Wallet" button (English), drawn at 1x, 2x and 3x. Google asks not to change it.
const BUTTON_IMAGE = require("../../../assets/images/add-to-google-wallet.png")
// Size of the artwork: 283 by 50
const BUTTON_RATIO = 283 / 50
// As tall as the "Show my code" button (58), never under Google's 48 minimum
const BUTTON_MAX_WIDTH = 58 * BUTTON_RATIO

type Props = {
  storeId: Id
}

// Saves the customer's card of this shop to Google Wallet. Android only, and every platform in development to test it.
export const GoogleWalletButton = ({ storeId }: Props) => {
  const { getGoogleWalletLink, isPending } = useGetGoogleWalletLink()

  if (Platform.OS !== "android" && !__DEV__) return null

  const showError = () => Alert.alert("Could not open Google Wallet. Try again.")

  const addToWallet = () =>
    getGoogleWalletLink(
      { storeId },
      {
        onSuccess: (data) => {
          if (!data?.url) return showError()
          Linking.openURL(data.url).catch(showError)
        },
        onError: showError,
      },
    )

  return (
    // Google asks for at least 8 of clear space on every side
    <View className="mx-4 items-center p-2">
      <Pressable
        onPress={addToWallet}
        disabled={isPending}
        accessibilityRole="button"
        accessibilityLabel="Add to Google Wallet"
        accessibilityState={{ disabled: isPending, busy: isPending }}
        className="w-full items-center justify-center active:opacity-80"
        style={{ maxWidth: BUTTON_MAX_WIDTH, aspectRatio: BUTTON_RATIO }}
      >
        <Image
          source={BUTTON_IMAGE}
          resizeMode="contain"
          className={`h-full w-full ${isPending ? "opacity-40" : ""}`}
        />
        {isPending && (
          <View className="absolute inset-0 items-center justify-center">
            <RibbonLoader />
          </View>
        )}
      </Pressable>
    </View>
  )
}
