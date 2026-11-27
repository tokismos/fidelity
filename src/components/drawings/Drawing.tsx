import { AppleDrawing } from "@/components/drawings/AppleDrawing"
import { BagDrawing } from "@/components/drawings/BagDrawing"
import { BookDrawing } from "@/components/drawings/BookDrawing"
import { BurgerDrawing } from "@/components/drawings/BurgerDrawing"
import { CarDrawing } from "@/components/drawings/CarDrawing"
import { CoffeeDrawing } from "@/components/drawings/CoffeeDrawing"
import { CroissantDrawing } from "@/components/drawings/CroissantDrawing"
import { CupcakeDrawing } from "@/components/drawings/CupcakeDrawing"
import { DumbbellDrawing } from "@/components/drawings/DumbbellDrawing"
import { FlowerDrawing } from "@/components/drawings/FlowerDrawing"
import { GiftDrawing } from "@/components/drawings/GiftDrawing"
import { IceCreamDrawing } from "@/components/drawings/IceCreamDrawing"
import { PawDrawing } from "@/components/drawings/PawDrawing"
import { PhoneDrawing } from "@/components/drawings/PhoneDrawing"
import { PizzaDrawing } from "@/components/drawings/PizzaDrawing"
import { PolishDrawing } from "@/components/drawings/PolishDrawing"
import { ScissorsDrawing } from "@/components/drawings/ScissorsDrawing"
import { ShirtDrawing } from "@/components/drawings/ShirtDrawing"
import { ShoeDrawing } from "@/components/drawings/ShoeDrawing"
import { ShopDrawing } from "@/components/drawings/ShopDrawing"
import { StarDrawing } from "@/components/drawings/StarDrawing"
import { TagDrawing } from "@/components/drawings/TagDrawing"
import { VapeDrawing } from "@/components/drawings/VapeDrawing"
import { DrawingName } from "@/types"
import { ComponentType } from "react"
import { View } from "react-native"

type Props = {
  name: DrawingName
  size?: number
}

const DRAWING: Record<DrawingName, ComponentType<{ size: number }>> = {
  apple: AppleDrawing,
  bag: BagDrawing,
  book: BookDrawing,
  burger: BurgerDrawing,
  car: CarDrawing,
  coffee: CoffeeDrawing,
  croissant: CroissantDrawing,
  cupcake: CupcakeDrawing,
  dumbbell: DumbbellDrawing,
  flower: FlowerDrawing,
  gift: GiftDrawing,
  icecream: IceCreamDrawing,
  paw: PawDrawing,
  phone: PhoneDrawing,
  pizza: PizzaDrawing,
  polish: PolishDrawing,
  scissors: ScissorsDrawing,
  shirt: ShirtDrawing,
  shoe: ShoeDrawing,
  shop: ShopDrawing,
  star: StarDrawing,
  tag: TagDrawing,
  vape: VapeDrawing,
}

// One of the built in drawings, by name. It only decorates: the text beside it says what it is.
export const Drawing = ({ name, size = 64 }: Props) => {
  const Picture = DRAWING[name]

  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Picture size={size} />
    </View>
  )
}
