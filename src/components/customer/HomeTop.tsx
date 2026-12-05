import { HomeHeader } from "@/components/customer/HomeHeader"
import { HomeTotals } from "@/components/customer/HomeTotals"
import { ShopRing } from "@/components/customer/ShopRing"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { StoreOverview } from "@/types"
import { shopDrawing, shopTone } from "@/utils/drawings"
import { View } from "react-native"

type Props = {
  firstName: string
  overviews: StoreOverview[]
  // Rewards and wheel prizes ready in all the shops
  readyCount: number
  onShowCode: () => void
}

// Everything above the list of shops: the greeting, the ring of shops and the totals.
// With no shop yet only the greeting shows.
export const HomeTop = ({ firstName, overviews, readyCount, onShowCode }: Props) => {
  const shops = overviews.map(({ userStore }, index) => ({
    id: userStore.id,
    points: userStore.points,
    tone: shopTone(index),
    drawing: shopDrawing(userStore.store.picture),
  }))

  return (
    <View>
      <HomeHeader firstName={firstName} onShowCode={onShowCode} />
      {shops.length > 0 && (
        <>
          <ShopRing shops={shops} />
          <HomeTotals points={shops.reduce((sum, shop) => sum + shop.points, 0)} readyCount={readyCount} />
          <SectionTitle title="Your cards" />
        </>
      )}
    </View>
  )
}
