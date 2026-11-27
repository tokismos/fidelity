import { QrCode } from "@/components/QrCode"
import { ReadyToClaimCard } from "@/components/customer/ReadyToClaimCard"
import { AppText } from "@/components/ui/AppText"
import { LinkText } from "@/components/ui/LinkText"
import { Screen } from "@/components/ui/Screen"
import { SparkTitle } from "@/components/ui/SparkTitle"
import { Ticket } from "@/components/ui/Ticket"
import { colors } from "@/constants/colors"
import { useAuth } from "@/hooks/useAuth"
import { useGetProfile } from "@/hooks/useGetProfile"
import { useStoreOverviews } from "@/hooks/useStoreOverviews"
import { useWaitingPrizes } from "@/hooks/useWaitingPrizes"
import { rewardTickets } from "@/utils/rewardTickets"
import { customerName } from "@/utils/text"
import { supabase } from "@/utils/supabase"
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
      <SparkTitle title="My code" />
      <Ticket
        scallops="topBottom"
        fill={colors.surface}
        stroke={colors.line2}
        className="mx-4 mt-2 items-center px-5 pb-6 pt-7"
      >
        {userId && <QrCode value={userId} size={220} />}
        <AppText weight="black" numberOfLines={1} className="mt-4 text-center text-[26px] leading-[32px] text-ink">
          {customerName(profile ?? { email })}
        </AppText>
        <AppText weight="medium" className="mt-1 text-center text-[17px] text-ink">
          Show it at the counter.
        </AppText>
      </Ticket>
      {firstReady && (
        <ReadyToClaimCard
          ticket={firstReady}
          moreCount={ready.length - 1}
          onPress={() =>
            router.push({ pathname: "/user/reward/[rewardId]", params: { rewardId: firstReady.rewardId } })
          }
        />
      )}
      <View className="pt-6">
        <LinkText title="Log out" tone="quiet" onPress={confirmSignOut} />
      </View>
    </Screen>
  )
}
