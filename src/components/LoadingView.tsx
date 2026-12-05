import { AppText } from "@/components/ui/AppText"
import { KadoLoader } from "@/components/ui/KadoLoader"
import { View } from "react-native"

type Props = {
  message?: string
}

export const LoadingView = ({ message }: Props) => (
  <View
    accessible
    accessibilityRole="progressbar"
    accessibilityLabel={message ?? "Loading"}
    className="flex-1 items-center justify-center bg-ground px-8"
  >
    <KadoLoader size={96} />
    {message && <AppText className="mt-3 text-center text-ink-2">{message}</AppText>}
  </View>
)
