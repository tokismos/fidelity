import { PhotoPicker } from "@/components/PhotoPicker"
import { PicturePicker } from "@/components/PicturePicker"
import { Button } from "@/components/ui/Button"
import { Field } from "@/components/ui/Field"
import { Sheet } from "@/components/ui/Sheet"
import { useUpdateStore } from "@/hooks/useUpdateStore"
import { DrawingName, Store } from "@/types"
import { shopDrawing } from "@/utils/drawings"
import { useEffect, useState } from "react"
import { Alert, View } from "react-native"

type Props = {
  visible: boolean
  onClose: () => void
  store: Pick<Store, "name" | "image_url" | "picture">
}

// Changes the store name, picture and photo
export const StoreEditSheet = ({ visible, onClose, store }: Props) => {
  const [name, setName] = useState(store.name)
  const [image, setImage] = useState<string | null>(store.image_url)
  const [picture, setPicture] = useState<DrawingName>(shopDrawing(store.picture))
  const { updateStore, isPending } = useUpdateStore()

  // Starts from the saved values each time the sheet opens
  useEffect(() => {
    if (!visible) return
    setName(store.name)
    setImage(store.image_url)
    setPicture(shopDrawing(store.picture))
  }, [visible, store.name, store.image_url, store.picture])

  const save = () => {
    if (!name.trim()) return Alert.alert("Missing name", "Please enter your store name.")
    if (!image) return Alert.alert("Missing photo", "Please add a photo of your store.")

    updateStore(
      { name: name.trim(), image, picture },
      {
        onSuccess: onClose,
        onError: (error) => Alert.alert("Could not save the store", error.message),
      },
    )
  }

  return (
    <Sheet visible={visible} onClose={onClose} title="Name, picture and photo">
      <View className="gap-4">
        <Field label="Store name" value={name} onChangeText={setName} placeholder="My shop" />
        <PicturePicker
          label="Picture"
          value={picture}
          onChange={setPicture}
          firstGroup="shops"
          hint="Customers see this picture on your card."
        />
        <PhotoPicker label="Store photo" image={image} onChange={setImage} size="wide" />
      </View>
      <Button title="Save" onPress={save} isLoading={isPending} className="mt-6" />
    </Sheet>
  )
}
