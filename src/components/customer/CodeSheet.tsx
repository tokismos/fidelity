import { CodeCard } from "@/components/customer/CodeCard"
import { Button } from "@/components/ui/Button"
import { Sheet } from "@/components/ui/Sheet"
import { useAuth } from "@/hooks/useAuth"
import { View } from "react-native"

type Props = {
  visible: boolean
  onClose: () => void
  // The shop the customer is in, for the line under the title
  storeName?: string
}

// The customer's QR code, opened in place by every "Show my code" button
export const CodeSheet = ({ visible, onClose, storeName }: Props) => {
  const { userId } = useAuth()

  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      title="Your code"
      subtitle={storeName ? `Show it to the cashier at ${storeName}.` : "Show it at the counter."}
    >
      <View className="mb-3">
        <CodeCard value={userId || null} size={200} />
      </View>
      <Button title="Done" onPress={onClose} />
    </Sheet>
  )
}
