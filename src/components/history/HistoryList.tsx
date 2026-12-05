import { EmptyState } from "@/components/EmptyState"
import { HistoryRow } from "@/components/history/HistoryRow"
import { ListCard } from "@/components/ui/ListCard"
import { SectionTitle } from "@/components/ui/SectionTitle"
import { TimelineEntry, WheelSpin } from "@/types"
import { historyDays } from "@/utils/history"
import { pendingPrizes } from "@/utils/wheel"
import { FlashList } from "@shopify/flash-list"
import { ReactElement } from "react"
import { View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

type Props = {
  // Lines from useCustomerTimeline (or buildTimeline), newest first
  timeline: TimelineEntry[]
  // The customer's wheel spins. Prizes not given yet are shown with a "Waiting" chip.
  spins?: WheelSpin[]
  // Shown above the first day, e.g. a header the screen scrolls with the list
  header?: ReactElement
  onRefresh?: () => void
  refreshing?: boolean
}

// A customer's history, one card per day. It is the whole body of a screen: the list scrolls itself.
export const HistoryList = ({ timeline, spins = [], header, onRefresh, refreshing = false }: Props) => {
  const insets = useSafeAreaInsets()
  const prizes = pendingPrizes(spins)
  const waitingIds = new Set(prizes.map((prize) => prize.id))
  const days = historyDays(timeline, prizes)

  return (
    <FlashList
      data={days}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View>
          <SectionTitle title={item.title} />
          <ListCard className="mx-4">
            {item.entries.map((entry) => (
              <HistoryRow key={`${entry.kind}-${entry.id}`} entry={entry} waitingIds={waitingIds} />
            ))}
          </ListCard>
        </View>
      )}
      ListHeaderComponent={header}
      ListEmptyComponent={<EmptyState mascot="sleeping" title="No activity yet" />}
      contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
      showsVerticalScrollIndicator={false}
      onRefresh={onRefresh}
      refreshing={refreshing}
    />
  )
}
