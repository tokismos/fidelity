import { Mascot } from "@/components/Mascot"
import { AppText } from "@/components/ui/AppText"
import { Button } from "@/components/ui/Button"
import { NavBar } from "@/components/ui/NavBar"
import { Screen } from "@/components/ui/Screen"
import { View } from "react-native"

type Props = {
  storeName: string
  isPending: boolean
  onAdd: () => void
}

// A scanned person who is not a customer of the store yet. The store cannot read their profile
// until they are added, so their name shows once they are in.
export const NewCustomerView = ({ storeName, isPending, onAdd }: Props) => (
  <View className="flex-1 bg-ground">
    <NavBar title="New customer" />
    <Screen
      edges={["bottom"]}
      contentClassName="items-center justify-center px-5"
      footer={<Button title={`Add to ${storeName}`} icon="add" onPress={onAdd} isLoading={isPending} />}
    >
      <Mascot name="new-customer" size={170} />
      <AppText weight="black" className="mt-2 text-center text-[28px] leading-[32px] tracking-[-0.4px]">
        Not in {storeName} yet
      </AppText>
      <AppText className="mt-1 text-center text-ink-2">Add them to give points and rewards.</AppText>
    </Screen>
  </View>
)
