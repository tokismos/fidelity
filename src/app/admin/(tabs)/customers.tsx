import { CreateStoreFirst } from "@/components/CreateStoreFirst"
import { CustomerRow } from "@/components/CustomerRow"
import { EmptyState } from "@/components/EmptyState"
import { ErrorView } from "@/components/ErrorView"
import { LoadingView } from "@/components/LoadingView"
import { SearchField } from "@/components/SearchField"
import { LargeTitle } from "@/components/ui/LargeTitle"
import { Screen } from "@/components/ui/Screen"
import { colors } from "@/constants/colors"
import { useGetRewards } from "@/hooks/useGetRewards"
import { useGetStore } from "@/hooks/useGetStore"
import { useGetStoreCustomers } from "@/hooks/useGetStoreCustomers"
import { cheapestRewardCost } from "@/utils/rewards"
import { customerName } from "@/utils/text"
import { FlashList } from "@shopify/flash-list"
import { useState } from "react"
import { RefreshControl, View } from "react-native"

export default function Customers() {
  const [search, setSearch] = useState("")
  const [isRefreshing, setIsRefreshing] = useState(false)
  const store = useGetStore()
  const storeId = store.data?.id
  const customers = useGetStoreCustomers({ storeId })
  const rewards = useGetRewards({ storeId, activeOnly: true })

  if (store.isLoading) return <LoadingView />
  if (store.error) return <ErrorView message={store.error.message} onRetry={() => store.refetch()} />
  if (!store.data) {
    return (
      <Screen>
        <LargeTitle title="Customers" />
        <CreateStoreFirst />
      </Screen>
    )
  }

  const cheapest = cheapestRewardCost(rewards.data ?? [])

  const all = customers.data ?? []
  const query = search.trim().toLowerCase()
  const visible = query
    ? all.filter(
        (customer) =>
          customerName(customer.profile).toLowerCase().includes(query) ||
          (customer.profile?.email ?? "").toLowerCase().includes(query),
      )
    : all

  const refresh = async () => {
    setIsRefreshing(true)
    await Promise.all([customers.refetch(), rewards.refetch()])
    setIsRefreshing(false)
  }

  return (
    <Screen>
      <LargeTitle
        title="Customers"
        subtitle={customers.data ? `${all.length} in ${store.data.name}` : store.data.name}
      />
      <View className="mx-4 mb-[18px] mt-[14px]">
        <SearchField value={search} onChangeText={setSearch} placeholder="Name or email" />
      </View>

      {customers.isLoading ? (
        <LoadingView />
      ) : customers.error ? (
        <ErrorView message={customers.error.message} onRetry={() => customers.refetch()} />
      ) : (
        <FlashList
          data={visible}
          extraData={cheapest}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={{ paddingBottom: 24 }}
          refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={refresh} tintColor={colors.ink3} />}
          renderItem={({ item, index }) => (
            <View
              className={`mx-4 overflow-hidden bg-surface ${index === 0 ? "rounded-t-[28px]" : "border-t border-ground"} ${
                index === visible.length - 1 ? "rounded-b-[28px]" : ""
              }`}
            >
              <CustomerRow
                userId={item.user_id}
                points={item.points}
                profile={item.profile}
                canAfford={cheapest !== null && item.points >= cheapest}
              />
            </View>
          )}
          ListEmptyComponent={
            query ? (
              <EmptyState mascot="search" size="small" title="No customer found" message="Try another name or email." />
            ) : (
              <EmptyState
                mascot="no-customers"
                title="No customers yet"
                message="Scan a customer's code to add them."
              />
            )
          }
        />
      )}
    </Screen>
  )
}
