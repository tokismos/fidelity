import { CodeCard } from "@/components/customer/CodeCard"
import { ReadyToClaimCard } from "@/components/customer/ReadyToClaimCard"
import { AppText } from "@/components/ui/AppText"
import { LargeTitle } from "@/components/ui/LargeTitle"
import { LinkText } from "@/components/ui/LinkText"
import { Screen } from "@/components/ui/Screen"
import { useAuth } from "@/hooks/useAuth"
import { useGetProfile } from "@/hooks/useGetProfile"
import { useStoreOverviews } from "@/hooks/useStoreOverviews"
import { useWaitingPrizes } from "@/hooks/useWaitingPrizes"
import { rewardTickets } from "@/utils/rewardTickets"
import { supabase } from "@/utils/supabase"
import { customerName } from "@/utils/text"
import { router } from "expo-router"
import { Alert, View } from "react-native"

export default function Code() {
  const { userId, email } = useAuth()
  const { data: profile } = useGetProfile()
  const { storeIds, overviews } = useStoreOverviews()
  const prizes = useWaitingPrizes({ storeIds })
  const ready = rewardTickets(overviews, prizes.byStore).ready
  const firstReady = ready[0]

  const confirmSignOut = () =>
    Alert.alert("Log out", "Do you want to log out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Log out", style: "destructive", onPress: () => supabase.auth.signOut() },
    ])

  return (
    <Screen scroll>
      <LargeTitle title="My code" subtitle="Show it at the counter." />
      <View className="mt-1">
        <CodeCard value={userId || null} size={220} />
      </View>
      <AppText weight="black" numberOfLines={1} className="mx-5 mb-5 text-center text-[24px] leading-[30px]">
        {customerName(profile ?? { email })}
      </AppText>
      {firstReady && (
        <ReadyToClaimCard
          ticket={firstReady}
          moreCount={ready.length - 1}
          onPress={() =>
            router.push({ pathname: "/user/reward/[rewardId]", params: { rewardId: firstReady.rewardId } })
          }
        />
      )}
      <View className="pt-4">
        <LinkText title="Log out" tone="quiet" onPress={confirmSignOut} />
      </View>
    </Screen>
  )
}
