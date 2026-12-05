import { DRAWING_IMAGE } from "@/constants/drawingImages"
import { DrawingName } from "@/types"
import { Image } from "react-native"

type Props = {
  name: DrawingName
  size?: number
}

// One of the built in pictures, by name. It only decorates: the text beside it says what it is.
export const Drawing = ({ name, size = 64 }: Props) => (
  <Image
    source={DRAWING_IMAGE[name]}
    style={{ width: size, height: size }}
    resizeMode="contain"
    accessibilityElementsHidden
    importantForAccessibility="no-hide-descendants"
  />
)
