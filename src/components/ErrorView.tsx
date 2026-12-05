import { Mascot } from "@/components/Mascot"
import { AppText } from "@/components/ui/AppText"
import { Button } from "@/components/ui/Button"
import { useState } from "react"
import { View } from "react-native"

type Props = {
  message?: string
  // Loads the data again. With it a "Try again" button shows under the message.
  onRetry?: () => unknown
}

// What the phone reports when it cannot reach the server
const NO_CONNECTION = /network request failed|failed to fetch/i

// Shown instead of a screen or a list that could not load
export const ErrorView = ({ message, onRetry }: Props) => {
  const [isRetrying, setIsRetrying] = useState(false)
  const fallback = onRetry ? "Please try again." : "Please try again later."
  const text = message && NO_CONNECTION.test(message) ? "Check your connection and try again." : message || fallback

  const retry = async () => {
    setIsRetrying(true)
    await onRetry?.()
    setIsRetrying(false)
  }

  return (
    <View className="flex-1 items-center justify-center bg-ground px-8">
      <Mascot name="error" size={150} />
      <AppText weight="bold" accessibilityRole="header" className="mt-1 text-center text-[18px]">
        Could not load this
      </AppText>
      <AppText className="mt-1 text-center text-ink-2">{text}</AppText>
      {onRetry && <Button title="Try again" icon="refresh" onPress={retry} isLoading={isRetrying} className="mt-5" />}
    </View>
  )
}
