import { Mascot } from "@/components/Mascot"
import { AppText } from "@/components/ui/AppText"
import { Card } from "@/components/ui/Card"
import { NavBar } from "@/components/ui/NavBar"
import { Screen } from "@/components/ui/Screen"
import { colors } from "@/constants/colors"
import { REWARD_TYPE_INFO, REWARD_TYPE_ORDER } from "@/constants/rewardTypes"
import { Ionicons } from "@expo/vector-icons"
import { router } from "expo-router"
import { View } from "react-native"

export default function NewReward() {
  return (
    <View className="flex-1 bg-ground">
      <NavBar title="New reward" backIcon="close" inset="modal" />
      <Screen scroll edges={["bottom"]}>
        <AppText weight="black" accessibilityRole="header" className="mx-5 mb-4 mt-2 text-[24px] leading-[28px]">
          What do you want to give?
        </AppText>
        <View className="mx-4 gap-[10px]">
          {REWARD_TYPE_ORDER.map((type) => {
            const { title, description, mascot } = REWARD_TYPE_INFO[type]

            return (
              <Card
                key={type}
                onPress={() => router.push({ pathname: "/admin/upsert", params: { type } })}
                accessibilityLabel={`${title}, ${description}`}
                className="flex-row items-center gap-2 py-2 pl-2 pr-3"
              >
                <Mascot name={mascot} size={80} still />
                <View className="min-w-0 flex-1">
                  <AppText weight="bold" numberOfLines={2} className="text-[18px] leading-[22px]">
                    {title}
                  </AppText>
                  <AppText className="mt-[2px] text-[14px] leading-[18px] text-ink-2">{description}</AppText>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.ink3} />
              </Card>
            )
          })}
        </View>
      </Screen>
    </View>
  )
}
